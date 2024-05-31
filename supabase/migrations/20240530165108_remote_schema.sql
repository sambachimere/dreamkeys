
SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

CREATE EXTENSION IF NOT EXISTS "pg_net" WITH SCHEMA "extensions";

CREATE EXTENSION IF NOT EXISTS "pgsodium" WITH SCHEMA "pgsodium";

COMMENT ON SCHEMA "public" IS 'standard public schema';

CREATE EXTENSION IF NOT EXISTS "http" WITH SCHEMA "extensions";

CREATE EXTENSION IF NOT EXISTS "pg_graphql" WITH SCHEMA "graphql";

CREATE EXTENSION IF NOT EXISTS "pg_stat_statements" WITH SCHEMA "extensions";

CREATE EXTENSION IF NOT EXISTS "pgcrypto" WITH SCHEMA "extensions";

CREATE EXTENSION IF NOT EXISTS "pgjwt" WITH SCHEMA "extensions";

CREATE EXTENSION IF NOT EXISTS "uuid-ossp" WITH SCHEMA "extensions";

CREATE TYPE "public"."ApplicationStatuses" AS ENUM (
    'PENDING',
    'REFUSED',
    'VALIDATED',
    'CONFIRMED',
    'CANCELED'
);

ALTER TYPE "public"."ApplicationStatuses" OWNER TO "postgres";

COMMENT ON TYPE "public"."ApplicationStatuses" IS 'ApplicationStatuses';

CREATE TYPE "public"."ManagementOffers" AS ENUM (
    'STANDARD',
    'PREMIUM'
);

ALTER TYPE "public"."ManagementOffers" OWNER TO "postgres";

CREATE TYPE "public"."RentalOffers" AS ENUM (
    'STANDARD',
    'PREMIUM'
);

ALTER TYPE "public"."RentalOffers" OWNER TO "postgres";

CREATE TYPE "public"."dreamkeys_offer" AS ENUM (
    'RENTAL_ONLY_STANDARD',
    'RENTAL_ONLY_PREMIUM',
    'RENTAL_MANAGEMENT_STANDARD',
    'RENTAL_MANAGEMENT_PREMIUM'
);

ALTER TYPE "public"."dreamkeys_offer" OWNER TO "postgres";

CREATE TYPE "public"."user_property_payments_by_month" AS (
	"total_amount" double precision,
	"date" timestamp without time zone,
	"payment_type" "text"
);

ALTER TYPE "public"."user_property_payments_by_month" OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."create_mandate_and_update_profile"() RETURNS "trigger"
    LANGUAGE "plpgsql"
    AS $$BEGIN
  -- Insert a new mandate row and capture the new ID
  INSERT INTO public.mandates_legacy (profile_id)
  VALUES (NEW.profile_id)
  RETURNING id INTO NEW.last_mandate_id;

  -- Update the last_mandate_id in the profiles table
  UPDATE public.profiles
  SET last_mandate_id = NEW.last_mandate_id
  WHERE profile_id = NEW.profile_id;

  RETURN NEW;
END;$$;

ALTER FUNCTION "public"."create_mandate_and_update_profile"() OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."create_property_document"() RETURNS "trigger"
    LANGUAGE "plpgsql" SECURITY DEFINER
    AS $$BEGIN
  INSERT INTO public.properties_documents (
    property_id
  ) VALUES (
    new.property_id
  );
  RETURN new;
END;
$$;

ALTER FUNCTION "public"."create_property_document"() OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."create_tenant_file"() RETURNS "trigger"
    LANGUAGE "plpgsql"
    AS $$BEGIN
  INSERT INTO public.tenant_files (
    user_id
  ) VALUES (
    new.profile_id
  );
  RETURN new;
END;
$$;

ALTER FUNCTION "public"."create_tenant_file"() OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."delete_avatar"("avatar_url" "text", OUT "status" integer, OUT "content" character varying) RETURNS "record"
    LANGUAGE "plpgsql" SECURITY DEFINER
    AS $$
begin
  select
      into status, content
           result.status, result.content
      from public.delete_storage_object('avatars', avatar_url) as result;
end;
$$;

ALTER FUNCTION "public"."delete_avatar"("avatar_url" "text", OUT "status" integer, OUT "content" character varying) OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."delete_old_avatar"() RETURNS "trigger"
    LANGUAGE "plpgsql" SECURITY DEFINER
    AS $$
declare
  status int;
  content varchar;
begin
  if coalesce(old.avatar_url, '') <> ''
      and (tg_op = 'DELETE' or (old.avatar_url <> new.avatar_url)) then
    select
      into status, content
      result.status, result.content
      from public.delete_avatar(old.avatar_url) as result;
    if status <> 200 then
      raise warning 'Could not delete avatar: % %', status, content;
    end if;
  end if;
  if tg_op = 'DELETE' then
    return old;
  end if;
  return new;
end;
$$;

ALTER FUNCTION "public"."delete_old_avatar"() OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."delete_old_profile"() RETURNS "trigger"
    LANGUAGE "plpgsql" SECURITY DEFINER
    AS $$
begin
  delete from public.profiles where id = old.id;
  return old;
end;
$$;

ALTER FUNCTION "public"."delete_old_profile"() OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."delete_storage_object"("bucket" "text", "object" "text", OUT "status" integer, OUT "content" character varying) RETURNS "record"
    LANGUAGE "plpgsql" SECURITY DEFINER
    AS $$
declare
  project_url varchar := '<YOURPROJECTURL>';
  service_role_key varchar := '<YOURSERVICEROLEKEY>'; --  full access needed
  url varchar := project_url||'/storage/v1/object/'||bucket||'/'||object;
begin
  select
      into status, content
           result.status::int, result.content::varchar
      FROM extensions.http((
    'DELETE',
    url,
    ARRAY[extensions.http_header('authorization','Bearer '||service_role_key)],
    NULL,
    NULL)::extensions.http_request) as result;
end;
$$;

ALTER FUNCTION "public"."delete_storage_object"("bucket" "text", "object" "text", OUT "status" integer, OUT "content" character varying) OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."get_annual_benefit_for_owner"("p_owner_id" "uuid") RETURNS TABLE("year" timestamp with time zone, "annual_benefit" numeric)
    LANGUAGE "plpgsql"
    AS $$
BEGIN
    RETURN QUERY (
        SELECT
            DATE_TRUNC('year', p.date) AS year,
            SUM(
                CASE 
                    WHEN p.receiver = p_owner_id THEN p.amount
                    WHEN p.sender = p_owner_id THEN -p.amount
                    ELSE 0
                END
            ) AS annual_benefit
        FROM
            public.payments p
        WHERE
            p.receiver = p_owner_id OR p.sender = p_owner_id
        GROUP BY
            year
        ORDER BY
            year
    );
END;
$$;

ALTER FUNCTION "public"."get_annual_benefit_for_owner"("p_owner_id" "uuid") OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."get_application_by_id"("p_application_id" bigint) RETURNS TABLE("property_id" bigint, "property_address" "text", "property_surface" bigint, "property_rent" numeric, "application_id" bigint, "show_to_owner" boolean, "application_created_at" timestamp with time zone, "application_status" "text", "application_rental_start_date" timestamp with time zone, "tenant_file_id" bigint, "tenant_file_created_at" timestamp with time zone, "tenant_file_is_completed" boolean, "tenants" "jsonb", "guarantors" "jsonb")
    LANGUAGE "plpgsql"
    AS $$
BEGIN
    RETURN QUERY
    WITH unique_tenants AS (
        SELECT 
            a.application_id,
            jsonb_agg(DISTINCT jsonb_build_object(
                'tenant_id', t.tenant_id,
                'firstname', t.firstname,
                'lastname', t.lastname,
                'email', t.email,
                'date_of_birth', t.date_of_birth,
                'salary', t.salary,
                'professional_situation', t.professional_situation,
                'job_title', t.job_title,
                'job_start_date', t.job_start_date
            )) AS tenants
        FROM
            public.applications a
        JOIN 
            public.tenants t ON a.tenant_file_id = t.tenant_file_id
        GROUP BY 
            a.application_id
    ),
    unique_guarantors AS (
        SELECT 
            a.application_id,
            jsonb_agg(DISTINCT jsonb_build_object(
                'guarantor_id', g.guarantor_id,
                'firstname', g.firstname,
                'lastname', g.lastname,
                'email', g.email,
                'date_of_birth', g.date_of_birth,
                'salary', g.salary,
                'professional_situation', g.professional_situation,
                'job_title', g.job_title,
                'job_start_date', g.job_start_date
            )) AS guarantors
        FROM
            public.applications a
        JOIN 
            public.tenants t ON a.tenant_file_id = t.tenant_file_id
        LEFT JOIN 
            public.guarantors g ON t.tenant_id = g.tenant_id
        WHERE 
            g.guarantor_id IS NOT NULL
        GROUP BY 
            a.application_id
    )
    SELECT
        p.property_id,
        p.address AS property_address,
        p.surface AS property_surface,
        p.rent AS property_rent,
        a.application_id,
        a.show_to_owner,
        a.created_at AS application_created_at,
        a.status AS application_status,
        a.rental_start_date AS application_rental_start_date,
        tf.tenant_file_id,
        tf.created_at AS tenant_file_created_at,
        tf.file_is_complete AS tenant_file_is_completed,
        COALESCE(ut.tenants, '[]'::jsonb) AS tenants,
        COALESCE(ug.guarantors, '[]'::jsonb) AS guarantors
    FROM
        public.properties p
    JOIN
        public.applications a ON p.property_id = a.property_id
    JOIN
        public.tenant_files tf ON a.tenant_file_id = tf.tenant_file_id
    LEFT JOIN
        unique_tenants ut ON a.application_id = ut.application_id
    LEFT JOIN
        unique_guarantors ug ON a.application_id = ug.application_id
    WHERE
        a.application_id = p_application_id;
END;
$$;

ALTER FUNCTION "public"."get_application_by_id"("p_application_id" bigint) OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."get_applications_by_property"("p_webpage_slug" "text") RETURNS TABLE("property_id" bigint, "property_address" "text", "property_surface" bigint, "property_rent" numeric, "application_id" bigint, "show_to_owner" boolean, "application_created_at" timestamp with time zone, "application_status" "text", "application_rental_start_date" timestamp with time zone, "tenant_file_id" bigint, "tenant_file_created_at" timestamp with time zone, "tenant_file_is_completed" boolean, "tenants" "jsonb", "guarantors" "jsonb")
    LANGUAGE "plpgsql"
    AS $$
BEGIN
    RETURN QUERY
    WITH unique_tenants AS (
        SELECT 
            a.application_id,
            jsonb_agg(DISTINCT jsonb_build_object(
                'tenant_id', t.tenant_id,
                'firstname', t.firstname,
                'lastname', t.lastname,
                'email', t.email,
                'date_of_birth', t.date_of_birth,
                'salary', t.salary,
                'professional_situation', t.professional_situation,
                'job_title', t.job_title,
                'job_start_date', t.job_start_date
            )) AS tenants
        FROM
            public.applications a
        JOIN 
            public.tenants t ON a.tenant_file_id = t.tenant_file_id
        GROUP BY 
            a.application_id
    ),
    unique_guarantors AS (
        SELECT 
            a.application_id,
            jsonb_agg(DISTINCT jsonb_build_object(
                'guarantor_id', g.guarantor_id,
                'firstname', g.firstname,
                'lastname', g.lastname,
                'email', g.email,
                'date_of_birth', g.date_of_birth,
                'salary', g.salary,
                'professional_situation', g.professional_situation,
                'job_title', g.job_title,
                'job_start_date', g.job_start_date
            )) AS guarantors
        FROM
            public.applications a
        JOIN 
            public.tenants t ON a.tenant_file_id = t.tenant_file_id
        LEFT JOIN 
            public.guarantors g ON t.tenant_id = g.tenant_id
        WHERE 
            g.guarantor_id IS NOT NULL
        GROUP BY 
            a.application_id
    )
    SELECT
        p.property_id,
        p.address AS property_address,
        p.surface AS property_surface,
        p.rent AS property_rent,
        a.application_id,
        a.show_to_owner,
        a.created_at AS application_created_at,
        a.status AS application_status,
        a.rental_start_date AS application_rental_start_date,
        tf.tenant_file_id,
        tf.created_at AS tenant_file_created_at,
        tf.file_is_complete AS tenant_file_is_completed,
        COALESCE(ut.tenants, '[]'::jsonb) AS tenants,
        COALESCE(ug.guarantors, '[]'::jsonb) AS guarantors
    FROM
        public.properties p
    JOIN
        public.applications a ON p.property_id = a.property_id
    JOIN
        public.tenant_files tf ON a.tenant_file_id = tf.tenant_file_id
    LEFT JOIN
        unique_tenants ut ON a.application_id = ut.application_id
    LEFT JOIN
        unique_guarantors ug ON a.application_id = ug.application_id
    WHERE
        p.webpage_slug = p_webpage_slug;
END;
$$;

ALTER FUNCTION "public"."get_applications_by_property"("p_webpage_slug" "text") OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."get_current_monthly_benefit_for_owner"("p_owner_id" "uuid") RETURNS TABLE("month" timestamp with time zone, "monthly_benefit" numeric)
    LANGUAGE "plpgsql"
    AS $$
BEGIN
    -- Calculate the first day of the current month
    -- to ensure we're capturing the entire month's data.
    RETURN QUERY
    SELECT
        DATE_TRUNC('month', CURRENT_DATE) AS month,
        SUM(
            CASE 
                WHEN p.receiver = p_owner_id THEN p.amount
                WHEN p.sender = p_owner_id THEN -p.amount
                ELSE 0
            END
        ) AS monthly_benefit
    FROM
        public.payments p
    WHERE
        (p.receiver = p_owner_id OR p.sender = p_owner_id)
        AND DATE_TRUNC('month', p.date) = DATE_TRUNC('month', CURRENT_DATE)
    GROUP BY
        month;
END;
$$;

ALTER FUNCTION "public"."get_current_monthly_benefit_for_owner"("p_owner_id" "uuid") OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."get_interventions"() RETURNS TABLE("intervention_id" bigint, "intervention_created_at" timestamp with time zone, "intervention_tenant_file_id" bigint, "intervention_property_id" bigint, "intervention_type" "text", "cause" "text", "review_status" boolean, "quotation_path" "text", "quotation_status" boolean, "quotation_owner_validation" boolean, "intervention_datetime" timestamp with time zone, "intervention_status" boolean, "intervention_bill_path" "text", "intervention_bill_status" boolean, "intervention_bill_owner_validation" boolean, "intervention_payment_id" bigint, "intervention_payment_status" boolean, "intervention_medias" "jsonb"[], "quotations" "jsonb"[], "realisation_medias" "jsonb"[], "reject_bill_reason" "text", "address" "text", "surface" bigint, "rent" numeric, "floor" "text")
    LANGUAGE "plpgsql"
    AS $$
BEGIN
    RETURN QUERY
        SELECT 
            i.intervention_id,
            i.created_at,
            i.tenant_file_id,
            i.property_id,
            i.intervention_type,
            i.cause,
            i.review_status,
            i.quotation_path,
            i.quotation_status,
            i.quotation_owner_validation,
            i.intervention_datetime,
            i.intervention_status,
            i.intervention_bill_path,
            i.intervention_bill_status,
            i.intervention_bill_owner_validation,
            i.payment_id,
            i.payment_status,
            i.intervention_medias,
            i.quotations,
            i.realisation_medias,
            i.reject_bill_reason,
            -- Selecting columns from the properties table
            p.address,
            p.surface,
            p.rent,
            p.floor
        FROM 
            public.interventions i
        JOIN 
            public.properties p ON i.property_id = p.property_id;
END;
$$;

ALTER FUNCTION "public"."get_interventions"() OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."get_interventions_by_tenant_file"("p_tenant_file_id" bigint) RETURNS TABLE("intervention_id" bigint, "intervention_created_at" timestamp with time zone, "intervention_tenant_file_id" bigint, "intervention_property_id" bigint, "intervention_type" "text", "cause" "text", "review_status" boolean, "quotation_path" "text", "quotation_status" boolean, "quotation_owner_validation" boolean, "intervention_datetime" timestamp with time zone, "intervention_status" boolean, "intervention_bill_path" "text", "intervention_bill_status" boolean, "intervention_bill_owner_validation" boolean, "intervention_payment_id" bigint, "intervention_payment_status" boolean, "intervention_medias" "jsonb"[], "quotations" "jsonb"[], "realisation_medias" "jsonb"[], "reject_bill_reason" "text", "address" "text", "surface" bigint, "rent" numeric, "floor" "text")
    LANGUAGE "plpgsql"
    AS $$
BEGIN
    RETURN QUERY
        SELECT 
            -- Selecting columns from the interventions table
            i.intervention_id,
            i.created_at,
            i.tenant_file_id,
            i.property_id,
            i.intervention_type,
            i.cause,
            i.review_status,
            i.quotation_path,
            i.quotation_status,
            i.quotation_owner_validation,
            i.intervention_datetime,
            i.intervention_status,
            i.intervention_bill_path,
            i.intervention_bill_status,
            i.intervention_bill_owner_validation,
            i.payment_id,
            i.payment_status,
            i.intervention_medias,
            i.quotations,
            i.realisation_medias,
            i.reject_bill_reason,
            -- Selecting columns from the properties table
            p.address,
            p.surface,
            p.rent,
            p.floor
        FROM 
            public.interventions i
        JOIN 
            public.properties p ON i.property_id = p.property_id
        WHERE 
            i.tenant_file_id = p_tenant_file_id;
END;
$$;

ALTER FUNCTION "public"."get_interventions_by_tenant_file"("p_tenant_file_id" bigint) OWNER TO "postgres";

SET default_tablespace = '';

SET default_table_access_method = "heap";

CREATE TABLE IF NOT EXISTS "public"."mandates_legacy" (
    "id" bigint NOT NULL,
    "created_at" timestamp with time zone DEFAULT "now"() NOT NULL,
    "profile_id" "uuid",
    "num_of_housings" smallint DEFAULT '1'::smallint NOT NULL,
    "housings_managers" "text"[],
    "special_needs_due_to_situation" "text" DEFAULT ''::"text" NOT NULL,
    "most_important_factor" "text",
    "promotionnal_code" boolean,
    "the_promotionnal_code" "text" DEFAULT ''::"text" NOT NULL,
    "quote_tenant_search_service" "text",
    "quote_complete_rental_management_service" "text",
    "quote_unpaid_rent_insurance_service" "text",
    "owner_status" "text",
    "execute_contract" boolean DEFAULT true NOT NULL,
    "company_name" "text" DEFAULT ''::"text" NOT NULL,
    "siren_number" "text" DEFAULT ''::"text" NOT NULL,
    "company_postal_address" "text" DEFAULT ''::"text" NOT NULL,
    "multiple_housings" boolean DEFAULT false NOT NULL,
    "housings_infos" "text" DEFAULT ''::"text" NOT NULL,
    "availability_to_discuss" "text" DEFAULT ''::"text" NOT NULL,
    "updated_at" timestamp with time zone,
    "entirely_or_partially_rented" "text",
    "housings_availabilities" "text" DEFAULT ''::"text",
    "total_rent" integer DEFAULT 0 NOT NULL,
    "signed" boolean DEFAULT false,
    "iban" "text" DEFAULT 'FRXX XXXX XXXX XXXX XXXX XXX0 143'::"text"
);

ALTER TABLE "public"."mandates_legacy" OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."get_mandate"("p_property_id" bigint) RETURNS SETOF "public"."mandates_legacy"
    LANGUAGE "plpgsql"
    AS $$BEGIN
    RETURN QUERY
        SELECT m.*
        FROM mandates_legacy m
        JOIN properties p ON p.mandate_id = m.id
        WHERE p.property_id = p_property_id;
END;$$;

ALTER FUNCTION "public"."get_mandate"("p_property_id" bigint) OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."get_owner_applications_by_property"("p_webpage_slug" "text", "p_owner_id" "uuid") RETURNS TABLE("property_id" bigint, "property_address" "text", "property_surface" bigint, "property_rent" numeric, "application_id" bigint, "show_to_owner" boolean, "application_created_at" timestamp with time zone, "application_status" "text", "application_rental_start_date" timestamp with time zone, "tenant_file_id" bigint, "tenant_file_created_at" timestamp with time zone, "tenants" "jsonb", "guarantors" "jsonb")
    LANGUAGE "plpgsql"
    AS $$
BEGIN
    RETURN QUERY
    WITH unique_tenants AS (
        SELECT 
            a.application_id,
            jsonb_agg(DISTINCT jsonb_build_object(
                'tenant_id', t.tenant_id,
                'firstname', t.firstname,
                'lastname', t.lastname,
                'email', t.email,
                'date_of_birth', t.date_of_birth,
                'salary', t.salary,
                'professional_situation', t.professional_situation,
                'job_title', t.job_title,
                'job_start_date', t.job_start_date
            )) AS tenants
        FROM
            public.applications a
        JOIN 
            public.tenants t ON a.tenant_file_id = t.tenant_file_id
        GROUP BY 
            a.application_id
    ),
    unique_guarantors AS (
        SELECT 
            a.application_id,
            jsonb_agg(DISTINCT jsonb_build_object(
                'guarantor_id', g.guarantor_id,
                'firstname', g.firstname,
                'lastname', g.lastname,
                'email', g.email,
                'date_of_birth', g.date_of_birth,
                'salary', g.salary,
                'professional_situation', g.professional_situation,
                'job_title', g.job_title,
                'job_start_date', g.job_start_date
            )) AS guarantors
        FROM
            public.applications a
        JOIN 
            public.tenants t ON a.tenant_file_id = t.tenant_file_id
        LEFT JOIN 
            public.guarantors g ON t.tenant_id = g.tenant_id
        WHERE 
            g.guarantor_id IS NOT NULL
        GROUP BY 
            a.application_id
    )
    SELECT
        p.property_id,
        p.address AS property_address,
        p.surface AS property_surface,
        p.rent AS property_rent,
        a.application_id,
        a.show_to_owner,
        a.created_at AS application_created_at,
        a.status AS application_status,
        a.rental_start_date AS application_rental_start_date,
        tf.tenant_file_id,
        tf.created_at AS tenant_file_created_at,
        COALESCE(ut.tenants, '[]'::jsonb) AS tenants,
        COALESCE(ug.guarantors, '[]'::jsonb) AS guarantors
    FROM
        public.properties p
    JOIN
        public.applications a ON p.property_id = a.property_id
    JOIN
        public.tenant_files tf ON a.tenant_file_id = tf.tenant_file_id
    LEFT JOIN
        unique_tenants ut ON a.application_id = ut.application_id
    LEFT JOIN
        unique_guarantors ug ON a.application_id = ug.application_id
    WHERE
        p.owner_id = p_owner_id AND p.webpage_slug = p_webpage_slug AND a.show_to_owner = true;
END;
$$;

ALTER FUNCTION "public"."get_owner_applications_by_property"("p_webpage_slug" "text", "p_owner_id" "uuid") OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."get_owner_properties_with_applications"("owner_uuid" "uuid") RETURNS TABLE("property_id" bigint, "created_at" timestamp with time zone, "owner_id" "uuid", "address" "text", "furnished" "text", "number_of_rooms" "text", "rent" numeric, "charges" numeric, "webpage_slug" "text", "property_medias" "jsonb"[], "surface" bigint, "pending_count" bigint, "validated_count" bigint, "refused_count" bigint)
    LANGUAGE "sql"
    AS $$
    SELECT 
        p.property_id,
        p.created_at,
        p.owner_id,
        p.address,
        p.furnished,
        p.number_of_rooms,
        p.rent,
        p.charges,
        p.webpage_slug,
        p.property_medias,
        p.surface,
        COUNT(CASE WHEN a.status = 'PENDING' THEN 1 END) AS pending_count,
        COUNT(CASE WHEN a.status = 'VALIDATED' THEN 1 END) AS validated_count,
        COUNT(CASE WHEN a.status = 'REFUSED' THEN 1 END) AS refused_count
    FROM 
        properties p
    JOIN 
        applications a ON p.property_id = a.property_id
    WHERE 
        p.owner_id = owner_uuid
        AND a.show_to_owner = true
    GROUP BY
        p.property_id,
        p.created_at,
        p.owner_id,
        p.address
$$;

ALTER FUNCTION "public"."get_owner_properties_with_applications"("owner_uuid" "uuid") OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."get_owner_properties_with_applications_summaries"("owner_uuid" "uuid") RETURNS TABLE("property_id" bigint, "created_at" timestamp with time zone, "owner_id" "uuid", "address" "text", "furnished" "text", "number_of_rooms" "text", "rent" numeric, "charges" numeric, "webpage_slug" "text", "property_medias" "jsonb"[], "surface" bigint, "publication_date" timestamp with time zone, "pending_count" bigint, "validated_count" bigint, "refused_count" bigint, "applications_summaries" "jsonb")
    LANGUAGE "plpgsql"
    AS $$
BEGIN
    RETURN QUERY
    SELECT
        p.property_id,
        p.created_at,
        p.owner_id,
        p.address,
        p.furnished,
        p.number_of_rooms,
        p.rent,
        p.charges,
        p.webpage_slug,
        p.property_medias,
        p.surface,
        p.publication_date,
        COUNT(CASE WHEN a.status = 'PENDING' THEN 1 END) AS pending_count,
        COUNT(CASE WHEN a.status = 'VALIDATED' THEN 1 END) AS validated_count,
        COUNT(CASE WHEN a.status = 'REFUSED' THEN 1 END) AS refused_count,
        jsonb_agg(
            jsonb_build_object(
                'application_id', a.application_id,
                'application_name', a.name,
                'number_of_tenants', (SELECT COUNT(DISTINCT t.tenant_id) FROM public.tenants t WHERE t.tenant_file_id = a.tenant_file_id),
                'total_tenant_salaries', (SELECT COALESCE(SUM(t.salary), 0) FROM public.tenants t WHERE t.tenant_file_id = a.tenant_file_id),
                'number_of_guarantors', (SELECT COUNT(DISTINCT g.guarantor_id) FROM public.guarantors g JOIN public.tenants t ON t.tenant_id = g.tenant_id WHERE t.tenant_file_id = a.tenant_file_id),
                'total_guarantor_salaries', (SELECT COALESCE(SUM(g.salary), 0) FROM public.guarantors g JOIN public.tenants t ON t.tenant_id = g.tenant_id WHERE t.tenant_file_id = a.tenant_file_id),
                'application_status', a.status
            )
        ) AS applications_summaries
    FROM 
        properties p
    LEFT JOIN 
        applications a ON p.property_id = a.property_id AND a.show_to_owner = true
    WHERE 
        p.owner_id = owner_uuid
    GROUP BY
        p.property_id;
END;
$$;

ALTER FUNCTION "public"."get_owner_properties_with_applications_summaries"("owner_uuid" "uuid") OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."get_payments_by_application_id_by_period"("p_application_id" bigint, "p_start_date" timestamp with time zone, "p_end_date" timestamp with time zone) RETURNS TABLE("payment_id" bigint, "payment_created_at" timestamp with time zone, "payment_date" timestamp with time zone, "payment_amount" numeric, "payment_sender" "uuid", "payment_receiver" "uuid", "payment_type" "text", "payment_note" "text", "payment_type_id" bigint, "payment_beneficiary_account" "jsonb", "payment_year" integer, "payment_month" integer)
    LANGUAGE "plpgsql"
    AS $$
BEGIN
    RETURN QUERY
    SELECT
        p.payment_id,
        p.created_at AS payment_created_at,
        p.date AS payment_date,
        p.amount AS payment_amount,
        p.sender AS payment_sender,
        p.receiver AS payment_receiver,
        p.type AS payment_type,
        p.note AS payment_note,
        p.payment_type_id,
        p.beneficiary_account AS payment_beneficiary_account,
        EXTRACT(YEAR FROM p.date)::INT AS payment_year,
        EXTRACT(MONTH FROM p.date)::INT AS payment_month
    FROM
        public.payments p
    WHERE
        p.application_id = p_application_id
        AND p.date >= p_start_date
        AND p.date < p_end_date
    ORDER BY
        payment_year,
        payment_month,
        payment_date;
END;
$$;

ALTER FUNCTION "public"."get_payments_by_application_id_by_period"("p_application_id" bigint, "p_start_date" timestamp with time zone, "p_end_date" timestamp with time zone) OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."get_properties_with_applications"() RETURNS TABLE("property_id" bigint, "created_at" timestamp with time zone, "owner_id" "uuid", "address" "text", "furnished" "text", "number_of_rooms" "text", "rent" numeric, "charges" numeric, "webpage_slug" "text", "property_medias" "jsonb"[], "surface" bigint, "pending_count" bigint, "validated_count" bigint, "refused_count" bigint)
    LANGUAGE "sql"
    AS $$
    SELECT 
        p.property_id,
        p.created_at,
        p.owner_id,
        p.address,
        p.furnished,
        p.number_of_rooms,
        p.rent,
        p.charges,
        p.webpage_slug,
        p.property_medias,
        p.surface,
        COUNT(CASE WHEN a.status = 'PENDING' THEN 1 END) AS pending_count,
        COUNT(CASE WHEN a.status = 'VALIDATED' THEN 1 END) AS validated_count,
        COUNT(CASE WHEN a.status = 'REFUSED' THEN 1 END) AS refused_count
    FROM 
        properties p
    JOIN 
        applications a ON p.property_id = a.property_id
    GROUP BY
        p.property_id,
        p.created_at,
        p.owner_id,
        p.address
$$;

ALTER FUNCTION "public"."get_properties_with_applications"() OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."get_properties_with_applications_summaries"() RETURNS TABLE("property_id" bigint, "created_at" timestamp with time zone, "owner_id" "uuid", "address" "text", "furnished" "text", "number_of_rooms" "text", "rent" numeric, "charges" numeric, "webpage_slug" "text", "property_medias" "jsonb"[], "surface" bigint, "published" boolean, "publication_date" timestamp with time zone, "pending_count" bigint, "validated_count" bigint, "refused_count" bigint, "applications_summaries" "jsonb")
    LANGUAGE "plpgsql"
    AS $$
BEGIN
    RETURN QUERY
    SELECT
        p.property_id,
        p.created_at,
        p.owner_id,
        p.address,
        p.furnished,
        p.number_of_rooms,
        p.rent,
        p.charges,
        p.webpage_slug,
        p.property_medias,
        p.surface,
        p.published,
        p.publication_date,
        COUNT(CASE WHEN a.status = 'PENDING' THEN 1 END) AS pending_count,
        COUNT(CASE WHEN a.status = 'VALIDATED' THEN 1 END) AS validated_count,
        COUNT(CASE WHEN a.status = 'REFUSED' THEN 1 END) AS refused_count,
        jsonb_agg(
            jsonb_build_object(
                'application_id', a.application_id,
                'application_name', a.name,
                'number_of_tenants', (SELECT COUNT(DISTINCT t.tenant_id) FROM public.tenants t WHERE t.tenant_file_id = a.tenant_file_id),
                'total_tenant_salaries', (SELECT COALESCE(SUM(t.salary), 0) FROM public.tenants t WHERE t.tenant_file_id = a.tenant_file_id),
                'number_of_guarantors', (SELECT COUNT(DISTINCT g.guarantor_id) FROM public.guarantors g JOIN public.tenants t ON t.tenant_id = g.tenant_id WHERE t.tenant_file_id = a.tenant_file_id),
                'total_guarantor_salaries', (SELECT COALESCE(SUM(g.salary), 0) FROM public.guarantors g JOIN public.tenants t ON t.tenant_id = g.tenant_id WHERE t.tenant_file_id = a.tenant_file_id),
                'application_status', a.status
            )
        ) AS applications_summaries
    FROM 
        properties p
    LEFT JOIN 
        applications a ON p.property_id = a.property_id
    GROUP BY
        p.property_id;
END;
$$;

ALTER FUNCTION "public"."get_properties_with_applications_summaries"() OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."get_property_applications_summary"("p_property_id" bigint) RETURNS TABLE("application_name" "text", "number_of_tenants" integer, "total_tenant_salaries" double precision, "number_of_guarantors" integer, "total_guarantor_salaries" double precision, "application_status" "text")
    LANGUAGE "plpgsql"
    AS $$
BEGIN
    RETURN QUERY
    SELECT
        a.name AS application_name,
        COUNT(DISTINCT t.tenant_id)::INT AS number_of_tenants,
        COALESCE(SUM(t.salary), 0) AS total_tenant_salaries,
        COUNT(DISTINCT g.guarantor_id)::INT AS number_of_guarantors,
        COALESCE(SUM(g.salary), 0) AS total_guarantor_salaries,
        a.status AS application_status
    FROM
        public.applications a
    LEFT JOIN public.tenant_files tf ON a.tenant_file_id = tf.tenant_file_id
    LEFT JOIN public.tenants t ON tf.tenant_file_id = t.tenant_file_id
    LEFT JOIN public.guarantors g ON t.tenant_id = g.tenant_id
    WHERE
        a.property_id = p_property_id AND
        a.show_to_owner = TRUE
    GROUP BY
        a.application_id
    ORDER BY
        a.application_id;
END;
$$;

ALTER FUNCTION "public"."get_property_applications_summary"("p_property_id" bigint) OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."get_signed_mandates_with_properties"("p_profile_id" "uuid") RETURNS TABLE("mandate_id" bigint, "mandate_details" "jsonb", "properties" "jsonb")
    LANGUAGE "plpgsql"
    AS $$BEGIN
    RETURN QUERY
    SELECT
        m.id AS mandate_id,
        to_jsonb(m) - 'id' AS mandate_details, -- Convert the entire mandates row to JSONB, except the id
        (
            SELECT json_agg(
                json_build_object(
                    'property_medias', p.property_medias,
                    'published', p.published,
                    'number_of_rooms', p.number_of_rooms,
                    'surface', p.surface,
                    'rent', p.rent,
                    'address', p.address,
                    'property_id', p.property_id,
                    'owner_id', p.owner_id
                )
            )::jsonb -- Explicitly cast to jsonb
            FROM public.properties p
            WHERE p.mandate_id = m.id
        ) AS properties
    FROM
        public.mandates_legacy m
    WHERE
        m.profile_id = p_profile_id
        AND m.signed IS TRUE;
END;$$;

ALTER FUNCTION "public"."get_signed_mandates_with_properties"("p_profile_id" "uuid") OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."get_user_annual_profit_by_datetime"("p_user_id" "uuid", "p_start_datetime" timestamp with time zone, "p_end_datetime" timestamp with time zone) RETURNS TABLE("year" timestamp with time zone, "total_profit" numeric)
    LANGUAGE "plpgsql"
    AS $$
BEGIN
    RETURN QUERY (
        SELECT
            DATE_TRUNC('year', p.date) as year,
            SUM(
                CASE 
                    WHEN p.receiver = p_user_id THEN p.amount
                    ELSE -p.amount
                END
            ) AS total_profit
        FROM
            public.payments p
        WHERE
            p.date >= DATE_TRUNC('year', p_start_datetime)
            AND p.date <= DATE_TRUNC('year', p_end_datetime)
        GROUP BY
            year
        ORDER BY
            year
    );
END;
$$;

ALTER FUNCTION "public"."get_user_annual_profit_by_datetime"("p_user_id" "uuid", "p_start_datetime" timestamp with time zone, "p_end_datetime" timestamp with time zone) OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."get_user_annually_profit"("p_user_id" "uuid", "p_year" timestamp without time zone) RETURNS TABLE("date" timestamp without time zone, "profit" double precision)
    LANGUAGE "plpgsql" SECURITY DEFINER
    AS $$
BEGIN
    RETURN QUERY (
        SELECT
            DATE_TRUNC('month', payments."date"::TIMESTAMP) AS date,
            SUM(
            CASE WHEN payments.receiver = p_user_id
                THEN payments.amount
                ELSE -payments.amount
            END
        ) AS profit
        FROM
            payments
        WHERE
            DATE_TRUNC('year', payments."date"::TIMESTAMP) = p_year
        GROUP BY
            DATE_TRUNC('month', payments."date"::TIMESTAMP)
        ORDER BY
            DATE_TRUNC('month', payments."date"::TIMESTAMP)
    );
END;
$$;

ALTER FUNCTION "public"."get_user_annually_profit"("p_user_id" "uuid", "p_year" timestamp without time zone) OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."get_user_current_application_count"("p_user_id" "uuid") RETURNS integer
    LANGUAGE "plpgsql" SECURITY DEFINER
    AS $$
BEGIN
    RETURN (
        WITH property_not_yet_validated AS (
            SELECT
                applications.property_id
                , COUNT(applications.property_id) application_count
            FROM
                applications
            INNER JOIN properties
                ON properties.property_id = applications.property_id
            WHERE
                properties.owner_id = '38d256d4-5622-4dc6-ae9c-e9ee802458a0'
                AND applications.status = 'PENDING'
            GROUP BY
                applications.property_id
        )
        SELECT
            SUM(property_not_yet_validated.application_count)
        FROM
            property_not_yet_validated
    );
END;
$$;

ALTER FUNCTION "public"."get_user_current_application_count"("p_user_id" "uuid") OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."get_user_current_intervention_count"("p_user_id" "uuid") RETURNS integer
    LANGUAGE "plpgsql" SECURITY DEFINER
    AS $$
BEGIN
    RETURN (
        SELECT
            COUNT(interventions.intervention_id)
        FROM
            interventions
        INNER JOIN properties
            ON properties.property_id = interventions.property_id
            AND properties.owner_id = p_user_id
        WHERE
            COALESCE(
                (
                    interventions.quotation_status = TRUE
                    AND interventions.quotation_owner_validation IS NULL
                )
                OR (
                    interventions.intervention_bill_status = TRUE
                    AND interventions.intervention_bill_owner_validation IS NULL
                )
                , FALSE
            ) = TRUE
    );
END;
$$;

ALTER FUNCTION "public"."get_user_current_intervention_count"("p_user_id" "uuid") OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."get_user_gains"("p_user_id" "uuid") RETURNS TABLE("date" timestamp without time zone, "amount" numeric, "type" "text", "beneficiary_account" "jsonb", "note" "text")
    LANGUAGE "plpgsql" SECURITY DEFINER
    AS $$
BEGIN
    RETURN QUERY (
        SELECT 
            DATE_TRUNC('day', payments."date"::TIMESTAMP), 
            payments.amount, 
            payments.type,
            payments.beneficiary_account,
            payments.note
        FROM payments
        WHERE payments.receiver = p_user_id
        ORDER BY DATE_TRUNC('day', payments."date"::TIMESTAMP) DESC
    );
END;
$$;

ALTER FUNCTION "public"."get_user_gains"("p_user_id" "uuid") OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."get_user_interventions"("p_user_id" "uuid") RETURNS TABLE("intervention_id" bigint, "intervention_created_at" timestamp with time zone, "intervention_tenant_file_id" bigint, "intervention_property_id" bigint, "intervention_type" "text", "cause" "text", "review_status" boolean, "quotation_path" "text", "quotation_status" boolean, "quotation_owner_validation" boolean, "intervention_datetime" timestamp with time zone, "intervention_status" boolean, "intervention_bill_path" "text", "intervention_bill_status" boolean, "intervention_bill_owner_validation" boolean, "intervention_payment_id" bigint, "intervention_payment_status" boolean, "intervention_medias" "jsonb"[], "quotations" "jsonb"[], "realisation_medias" "jsonb"[], "reject_bill_reason" "text", "address" "text", "surface" bigint, "rent" numeric, "floor" "text")
    LANGUAGE "plpgsql"
    AS $$
BEGIN
    RETURN QUERY
        SELECT 
            i.intervention_id,
            i.created_at,
            i.tenant_file_id,
            i.property_id,
            i.intervention_type,
            i.cause,
            i.review_status,
            i.quotation_path,
            i.quotation_status,
            i.quotation_owner_validation,
            i.intervention_datetime,
            i.intervention_status,
            i.intervention_bill_path,
            i.intervention_bill_status,
            i.intervention_bill_owner_validation,
            i.payment_id,
            i.payment_status,
            i.intervention_medias,
            i.quotations,
            i.realisation_medias,
            i.reject_bill_reason,
            -- Selecting columns from the properties table
            p.address,
            p.surface,
            p.rent,
            p.floor
        FROM 
            public.interventions i
        JOIN 
            public.properties p ON i.property_id = p.property_id
        WHERE 
            p.owner_id = p_user_id;
END;
$$;

ALTER FUNCTION "public"."get_user_interventions"("p_user_id" "uuid") OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."get_user_monthly_gains"("p_user_id" "uuid", "p_month" timestamp without time zone) RETURNS TABLE("date" timestamp without time zone, "gains" double precision)
    LANGUAGE "plpgsql" SECURITY DEFINER
    AS $$
BEGIN
    RETURN QUERY (
        SELECT
            DATE_TRUNC('month', payments."date"::TIMESTAMP) AS date,
            SUM(
                CASE WHEN payments.receiver = p_user_id
                    THEN payments.amount
                END
            ) AS gains
        FROM 
            payments
        WHERE
            DATE_TRUNC('month', payments."date"::TIMESTAMP) = p_month
        GROUP BY
            DATE_TRUNC('month', payments."date"::TIMESTAMP)
    );
END;
$$;

ALTER FUNCTION "public"."get_user_monthly_gains"("p_user_id" "uuid", "p_month" timestamp without time zone) OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."get_user_monthly_gains_by_property"("p_user_id" "uuid", "p_month" timestamp without time zone, "p_property_id" integer) RETURNS TABLE("date" timestamp without time zone, "gains" double precision)
    LANGUAGE "plpgsql" SECURITY DEFINER
    AS $$
BEGIN
    RETURN QUERY (
        SELECT
            DATE_TRUNC('month', payments."date"::TIMESTAMP) AS date,
            SUM(
                CASE WHEN payments.receiver = p_user_id
                    THEN payments.amount
                END
            ) AS gains
        FROM 
            payments
        WHERE
            DATE_TRUNC('month', payments."date"::TIMESTAMP) = p_month
            AND property_id = p_property_id
        GROUP BY
            DATE_TRUNC('month', payments."date"::TIMESTAMP)
    );
END;
$$;

ALTER FUNCTION "public"."get_user_monthly_gains_by_property"("p_user_id" "uuid", "p_month" timestamp without time zone, "p_property_id" integer) OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."get_user_monthly_profit"("p_user_id" "uuid", "p_month" timestamp without time zone) RETURNS TABLE("date" timestamp without time zone, "profit" double precision)
    LANGUAGE "plpgsql" SECURITY DEFINER
    AS $$
BEGIN
    RETURN QUERY (
        SELECT
            DATE_TRUNC('month', payments."date"::TIMESTAMP) AS date,
            SUM(
                CASE WHEN payments.receiver = p_user_id
                    THEN payments.amount
                    ELSE -payments.amount
                END
            ) AS profit
        FROM 
            payments
        WHERE
            DATE_TRUNC('month', payments."date"::TIMESTAMP) = p_month
        GROUP BY
            DATE_TRUNC('month', payments."date"::TIMESTAMP)
    );
END;
$$;

ALTER FUNCTION "public"."get_user_monthly_profit"("p_user_id" "uuid", "p_month" timestamp without time zone) OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."get_user_monthly_profit_by_datetime"("p_user_id" "uuid", "p_start_datetime" timestamp with time zone, "p_end_datetime" timestamp with time zone) RETURNS TABLE("month" timestamp with time zone, "total_profit" numeric)
    LANGUAGE "plpgsql"
    AS $$
BEGIN
    RETURN QUERY (
        SELECT
            DATE_TRUNC('month', p.date)::TIMESTAMPTZ as month, -- Explicitly cast to TIMESTAMPTZ
            SUM(
                CASE WHEN p.receiver = p_user_id
                    THEN p.amount
                    ELSE -p.amount
                END
            ) AS amount
        FROM
            payments p
        WHERE
            DATE_TRUNC('month', p.date)::TIMESTAMPTZ >= DATE_TRUNC('month', p_start_datetime)::TIMESTAMPTZ
            AND DATE_TRUNC('month', p.date)::TIMESTAMPTZ <= DATE_TRUNC('month', p_end_datetime)::TIMESTAMPTZ
        GROUP BY
            month
        ORDER BY
            month
    );
END;
$$;

ALTER FUNCTION "public"."get_user_monthly_profit_by_datetime"("p_user_id" "uuid", "p_start_datetime" timestamp with time zone, "p_end_datetime" timestamp with time zone) OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."get_user_monthly_profit_by_property"("p_user_id" "uuid", "p_month" timestamp without time zone, "p_property_id" integer) RETURNS TABLE("date" timestamp without time zone, "profit" double precision)
    LANGUAGE "plpgsql" SECURITY DEFINER
    AS $$
BEGIN
    RETURN QUERY (
       SELECT
            DATE_TRUNC('month', payments."date"::TIMESTAMP) AS date,
            SUM(
                CASE WHEN payments.receiver = p_user_id
                    THEN payments.amount
                    ELSE -payments.amount
                END
            ) AS profit
        FROM
            payments
        WHERE
            DATE_TRUNC('month', payments."date"::TIMESTAMP) = DATE_TRUNC('month', p_month::TIMESTAMP)
            AND property_id = p_property_id
        GROUP BY
            DATE_TRUNC('month', payments."date"::TIMESTAMP)
    );
END;
$$;

ALTER FUNCTION "public"."get_user_monthly_profit_by_property"("p_user_id" "uuid", "p_month" timestamp without time zone, "p_property_id" integer) OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."get_user_monthly_profits_by_period"("user_id" "uuid", "start_date" timestamp without time zone, "end_date" timestamp without time zone) RETURNS TABLE("date" timestamp without time zone, "total_profit" numeric)
    LANGUAGE "plpgsql" SECURITY DEFINER
    AS $$
BEGIN
  RETURN QUERY (
    SELECT
      DATE_TRUNC('month', payments."date"::TIMESTAMP) AS date,
      SUM(
        CASE WHEN payments.receiver = user_id
          THEN amount ELSE 0 END) - SUM(CASE WHEN payments.sender = user_id
          THEN amount ELSE 0 END) AS total_profit
    FROM
      payments
    WHERE
      (payments.receiver = user_id OR payments.sender = user_id)
      AND DATE_TRUNC('month', payments."date"::TIMESTAMP) BETWEEN start_date AND end_date
    GROUP BY
      DATE_TRUNC('month', payments."date"::TIMESTAMP)
    ORDER BY
      date ASC
  );
END;
$$;

ALTER FUNCTION "public"."get_user_monthly_profits_by_period"("user_id" "uuid", "start_date" timestamp without time zone, "end_date" timestamp without time zone) OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."get_user_profile"("p_user_id" "uuid") RETURNS TABLE("profile_id" "uuid", "updated_at" timestamp with time zone, "type" "text", "first_name" "text", "last_name" "text", "avatar_url" "text", "email" character varying, "raw_user_meta_data" "jsonb")
    LANGUAGE "plpgsql" SECURITY DEFINER
    AS $$
BEGIN
  RETURN QUERY (
    select 
        profiles.profile_id
      , profiles.updated_at
      , profiles.type
      , profiles.first_name
      , profiles.last_name
      , profiles.avatar_url
      , users.email
      , users.raw_user_meta_data
    from
      public.profiles as profiles
    left join auth.users as users
      on users.id = profiles.profile_id
    where profiles.profile_id = p_user_id
  );
END;
$$;

ALTER FUNCTION "public"."get_user_profile"("p_user_id" "uuid") OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."get_user_properties_payments_by_month"("p_user_id" "uuid", "p_month" timestamp without time zone) RETURNS TABLE("total_amount" double precision, "date" timestamp without time zone, "payment_type" "text")
    LANGUAGE "plpgsql" SECURITY DEFINER
    AS $$
BEGIN
    RETURN QUERY (
        SELECT
              sum(amount) AS total_amount
            , date_trunc('month', payments."date"::TIMESTAMP) AS date
            , payments."type" AS payment_type
        FROM
            payments
        INNER JOIN properties
            ON properties.property_id = payments.property_id
        INNER JOIN profiles
            ON profiles.profile_id = properties.owner_id
            AND profile_id = p_user_id
        WHERE
            date_trunc('month', payments."date"::TIMESTAMP) = date_trunc('month', p_month)
        GROUP BY
              payments.property_id
            , payments."date"
            , payments."type"
        );
END;
$$;

ALTER FUNCTION "public"."get_user_properties_payments_by_month"("p_user_id" "uuid", "p_month" timestamp without time zone) OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."get_user_spendings"("p_user_id" "uuid") RETURNS TABLE("date" timestamp without time zone, "amount" numeric, "type" "text", "note" "text")
    LANGUAGE "plpgsql" SECURITY DEFINER
    AS $$
BEGIN
    RETURN QUERY (
        SELECT 
            DATE_TRUNC('day', payments."date"::TIMESTAMP),
            payments.amount, 
            payments.type,
            payments.note
        FROM payments
        WHERE payments.sender = p_user_id
        ORDER BY DATE_TRUNC('day', payments."date"::TIMESTAMP) DESC
    );
END;
$$;

ALTER FUNCTION "public"."get_user_spendings"("p_user_id" "uuid") OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."get_validated_application_for_property"("p_property_id" bigint, "p_owner_id" "uuid") RETURNS TABLE("property_id" bigint, "application_id" bigint, "application_created_at" timestamp with time zone, "application_status" "text", "application_rental_start_date" timestamp with time zone, "application_rental_end_date" timestamp with time zone, "tenant_file_id" bigint, "tenant_file_created_at" timestamp with time zone, "tenants" "jsonb", "guarantors" "jsonb")
    LANGUAGE "plpgsql"
    AS $$
BEGIN
    RETURN QUERY
    WITH unique_tenants AS (
        SELECT 
            a.application_id,
            jsonb_agg(DISTINCT jsonb_build_object(
                'tenant_id', t.tenant_id,
                'firstname', t.firstname,
                'lastname', t.lastname,
                'email', t.email,
                'date_of_birth', t.date_of_birth,
                'salary', t.salary,
                'professional_situation', t.professional_situation,
                'job_title', t.job_title,
                'job_start_date', t.job_start_date
            )) AS tenants
        FROM
            public.applications a
        JOIN 
            public.tenants t ON a.tenant_file_id = t.tenant_file_id
        GROUP BY 
            a.application_id
    ),
    unique_guarantors AS (
        SELECT 
            a.application_id,
            jsonb_agg(DISTINCT jsonb_build_object(
                'guarantor_id', g.guarantor_id,
                'firstname', g.firstname,
                'lastname', g.lastname,
                'email', g.email,
                'date_of_birth', g.date_of_birth,
                'salary', g.salary,
                'professional_situation', g.professional_situation,
                'job_title', g.job_title,
                'job_start_date', g.job_start_date
            )) AS guarantors
        FROM
            public.applications a
        JOIN 
            public.tenants t ON a.tenant_file_id = t.tenant_file_id
        LEFT JOIN 
            public.guarantors g ON t.tenant_id = g.tenant_id
        WHERE 
            g.guarantor_id IS NOT NULL
        GROUP BY 
            a.application_id
    )
    SELECT
        p.property_id,
        a.application_id,
        a.created_at AS application_created_at,
        a.status AS application_status,
        a.rental_start_date AS application_rental_start_date,
        a.rental_end_date AS application_rental_end_date,
        tf.tenant_file_id,
        tf.created_at AS tenant_file_created_at,
        COALESCE(ut.tenants, '[]'::jsonb) AS tenants,
        COALESCE(ug.guarantors, '[]'::jsonb) AS guarantors
    FROM
        public.properties p
    JOIN
        public.applications a ON p.property_id = a.property_id
    JOIN
        public.tenant_files tf ON a.tenant_file_id = tf.tenant_file_id
    LEFT JOIN
        unique_tenants ut ON a.application_id = ut.application_id
    LEFT JOIN
        unique_guarantors ug ON a.application_id = ug.application_id
    WHERE
        p.owner_id = p_owner_id AND p.property_id = p_property_id AND a.status = 'VALIDATED';
END;
$$;

ALTER FUNCTION "public"."get_validated_application_for_property"("p_property_id" bigint, "p_owner_id" "uuid") OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."handle_new_user"() RETURNS "trigger"
    LANGUAGE "plpgsql" SECURITY DEFINER
    AS $$BEGIN
  INSERT INTO public.profiles (
      profile_id
    , email
    , first_name
    , last_name
    , phone_number
    , type
    , referral_code
    , sponsor_id
  ) VALUES (
      new.id
    , new.raw_user_meta_data ->> 'email'
    , new.raw_user_meta_data ->> 'first_name'
    , new.raw_user_meta_data ->> 'last_name'
    , new.raw_user_meta_data ->> 'phone_number'
    , new.raw_user_meta_data ->> 'type'
    , new.raw_user_meta_data ->> 'referral_code'
    , new.raw_user_meta_data ->> 'sponsor_id'
  );

  RETURN new;
END;$$;

ALTER FUNCTION "public"."handle_new_user"() OWNER TO "postgres";

CREATE OR REPLACE FUNCTION "public"."verify_user_password"("password" "text") RETURNS boolean
    LANGUAGE "plpgsql" SECURITY DEFINER
    AS $$
BEGIN
  RETURN EXISTS (
    SELECT id 
    FROM auth.users 
    WHERE id = auth.uid() AND encrypted_password = crypt(password::text, auth.users.encrypted_password)
  );
END;
$$;

ALTER FUNCTION "public"."verify_user_password"("password" "text") OWNER TO "postgres";

CREATE TABLE IF NOT EXISTS "public"."alerts" (
    "alert_id" bigint NOT NULL,
    "created_at" timestamp with time zone DEFAULT "now"(),
    "profile_id" "uuid" NOT NULL,
    "alert_filters" "jsonb"
);

ALTER TABLE "public"."alerts" OWNER TO "postgres";

COMMENT ON TABLE "public"."alerts" IS 'alerts';

COMMENT ON COLUMN "public"."alerts"."alert_id" IS 'PK';

COMMENT ON COLUMN "public"."alerts"."profile_id" IS 'FK -> profiles';

ALTER TABLE "public"."alerts" ALTER COLUMN "alert_id" ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME "public"."alerts_alert_id_seq"
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);

CREATE TABLE IF NOT EXISTS "public"."applications" (
    "application_id" bigint NOT NULL,
    "created_at" timestamp with time zone DEFAULT "now"(),
    "tenant_file_id" bigint NOT NULL,
    "property_id" bigint NOT NULL,
    "status" "text" DEFAULT 'PENDING'::"text",
    "show_to_owner" boolean DEFAULT false,
    "rental_start_date" timestamp with time zone,
    "rental_end_date" timestamp with time zone,
    "name" "text",
    "lease_document_metadata" "jsonb"
);

ALTER TABLE "public"."applications" OWNER TO "postgres";

COMMENT ON TABLE "public"."applications" IS 'candidatures';

COMMENT ON COLUMN "public"."applications"."application_id" IS 'PK';

COMMENT ON COLUMN "public"."applications"."tenant_file_id" IS 'FK -> tenant_files';

COMMENT ON COLUMN "public"."applications"."property_id" IS 'FK -> properties';

COMMENT ON COLUMN "public"."applications"."status" IS 'PENDING | VALIDATED | REFUSED';

COMMENT ON COLUMN "public"."applications"."lease_document_metadata" IS 'LeaseDocumentMetadata';

ALTER TABLE "public"."applications" ALTER COLUMN "application_id" ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME "public"."applications_application_id_seq"
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);

CREATE TABLE IF NOT EXISTS "public"."guarantors" (
    "guarantor_id" "uuid" DEFAULT "extensions"."uuid_generate_v4"() NOT NULL,
    "created_at" timestamp with time zone DEFAULT "now"(),
    "tenant_id" "uuid" NOT NULL,
    "guarantor_type" "text",
    "firstname" "text",
    "lastname" "text",
    "email" "text",
    "phone_number" "text",
    "date_of_birth" timestamp with time zone,
    "professional_situation" "text",
    "salary" double precision,
    "additional_informations" "text",
    "guarantor_situation" "text",
    "nationality" "text",
    "rcs_number" "text",
    "contract_ref" "text",
    "trial_period" boolean,
    "company_name" "text",
    "residence_permit_duration" "text",
    "completion_date_of_study" timestamp with time zone,
    "date_of_creation" timestamp with time zone,
    "job_start_date" timestamp with time zone,
    "job_start_end" timestamp with time zone,
    "job_title" "text",
    "place_of_birth" "text",
    "thirdparty_name" "text",
    "identity_card_medias" "jsonb"[],
    "identity_card_medias_missing" "text",
    "identity_card_status" boolean,
    "proof_of_residence_medias" "jsonb"[],
    "proof_of_residence_medias_missing" "text",
    "proof_of_residence_status" boolean,
    "work_certificate_medias" "jsonb"[],
    "work_certificate_medias_missing" "text",
    "work_certificate_status" boolean,
    "proof_of_income_medias" "jsonb"[],
    "proof_of_income_medias_missing" "text",
    "proof_of_income_status" boolean,
    "tax_notice_medias" "jsonb"[],
    "tax_notice_medias_missing" "text",
    "tax_notice_status" boolean,
    "other_document_medias" "jsonb"[],
    "other_document_medias_missing" "text",
    "other_document_status" boolean,
    "file_is_complete" boolean,
    "warranty_certificate_medias" "jsonb"[],
    "warranty_certificate_medias_missing" "text",
    "warranty_certificate_status" boolean,
    "number_of_incomplete_documents" bigint,
    "documents_rejects_reasons" "jsonb"
);

ALTER TABLE "public"."guarantors" OWNER TO "postgres";

COMMENT ON TABLE "public"."guarantors" IS 'garants d''un locataire';

COMMENT ON COLUMN "public"."guarantors"."guarantor_id" IS 'PK';

COMMENT ON COLUMN "public"."guarantors"."tenant_id" IS 'FK -> tenants';

CREATE TABLE IF NOT EXISTS "public"."interventions" (
    "intervention_id" bigint NOT NULL,
    "created_at" timestamp with time zone DEFAULT "now"(),
    "tenant_file_id" bigint,
    "property_id" bigint NOT NULL,
    "intervention_type" "text" NOT NULL,
    "cause" "text" NOT NULL,
    "review_status" boolean,
    "quotation_path" "text",
    "quotation_status" boolean,
    "quotation_owner_validation" boolean,
    "intervention_datetime" timestamp with time zone,
    "intervention_status" boolean,
    "intervention_bill_path" "text",
    "intervention_bill_status" boolean,
    "intervention_bill_owner_validation" boolean,
    "payment_id" bigint,
    "payment_status" boolean,
    "intervention_medias" "jsonb"[],
    "quotations" "jsonb"[],
    "realisation_medias" "jsonb"[],
    "reject_bill_reason" "text"
);

ALTER TABLE "public"."interventions" OWNER TO "postgres";

COMMENT ON TABLE "public"."interventions" IS 'interventions';

COMMENT ON COLUMN "public"."interventions"."intervention_id" IS 'PK';

COMMENT ON COLUMN "public"."interventions"."tenant_file_id" IS 'FK -> tenant_files ; might not be useful for tenant';

COMMENT ON COLUMN "public"."interventions"."property_id" IS 'FK -> properties';

COMMENT ON COLUMN "public"."interventions"."intervention_type" IS 'plumbing | water_damage | eletricity | equipment | admin | maintenance | paint | payment | keys | other';

COMMENT ON COLUMN "public"."interventions"."cause" IS 'quick description of the cause of intervention';

COMMENT ON COLUMN "public"."interventions"."review_status" IS '"Traitement par votre gestionaire" status';

COMMENT ON COLUMN "public"."interventions"."quotation_path" IS 'Devis PDF (storage path)';

COMMENT ON COLUMN "public"."interventions"."quotation_status" IS '"Redaction du devis" status';

COMMENT ON COLUMN "public"."interventions"."quotation_owner_validation" IS '"Validation proprietaire" status';

COMMENT ON COLUMN "public"."interventions"."intervention_datetime" IS '"Planification avec votre locataire" status and date';

COMMENT ON COLUMN "public"."interventions"."intervention_status" IS '"Realisation de l''intervention" status';

COMMENT ON COLUMN "public"."interventions"."intervention_bill_path" IS 'facture PDF (storage path)';

COMMENT ON COLUMN "public"."interventions"."intervention_bill_status" IS '"Redaction de la facture" status';

COMMENT ON COLUMN "public"."interventions"."intervention_bill_owner_validation" IS '"Validation proprietaire" status';

COMMENT ON COLUMN "public"."interventions"."payment_id" IS 'FK -> payments';

COMMENT ON COLUMN "public"."interventions"."intervention_medias" IS '[ { image_path, description } ]';

ALTER TABLE "public"."interventions" ALTER COLUMN "intervention_id" ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME "public"."interventions_id_seq"
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);

CREATE TABLE IF NOT EXISTS "public"."mandates" (
    "id" bigint NOT NULL,
    "created_at" timestamp with time zone DEFAULT "now"() NOT NULL,
    "profile_id" "uuid",
    "property_id" bigint,
    "mandate_metadata" "jsonb",
    "rental_offer" "public"."RentalOffers",
    "management_offer" "public"."ManagementOffers",
    "has_insurance" boolean,
    "iban" "text"
);

ALTER TABLE "public"."mandates" OWNER TO "postgres";

ALTER TABLE "public"."mandates_legacy" ALTER COLUMN "id" ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME "public"."mandates_id_seq"
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);

CREATE TABLE IF NOT EXISTS "public"."notifications" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "created_at" timestamp with time zone DEFAULT "now"(),
    "title" "text",
    "content" "text",
    "redirection_url" "text",
    "notification_type" "text",
    "profile_id" "uuid",
    "property_id" bigint,
    "intervention_id" bigint,
    "application_id" bigint,
    "tenant_file_id" bigint,
    "tenant_id" "uuid",
    "gurantor_id" "uuid",
    "property_document_id" bigint,
    "payment_id" bigint,
    "has_seen" boolean
);

ALTER TABLE "public"."notifications" OWNER TO "postgres";

COMMENT ON COLUMN "public"."notifications"."profile_id" IS 'FK -> profiles';

COMMENT ON COLUMN "public"."notifications"."property_id" IS 'FK -> properties';

COMMENT ON COLUMN "public"."notifications"."intervention_id" IS 'FK -> interventions';

COMMENT ON COLUMN "public"."notifications"."application_id" IS 'FK -> applications';

COMMENT ON COLUMN "public"."notifications"."tenant_file_id" IS 'FK -> tenant_files';

COMMENT ON COLUMN "public"."notifications"."tenant_id" IS 'FK -> tenants';

COMMENT ON COLUMN "public"."notifications"."gurantor_id" IS 'FK -> guarantors';

COMMENT ON COLUMN "public"."notifications"."property_document_id" IS 'FK -> properties_documents';

COMMENT ON COLUMN "public"."notifications"."payment_id" IS '	 FK -> payments';

CREATE TABLE IF NOT EXISTS "public"."payment_types" (
    "id" bigint NOT NULL,
    "created_at" timestamp with time zone DEFAULT "now"() NOT NULL,
    "name" "text"
);

ALTER TABLE "public"."payment_types" OWNER TO "postgres";

ALTER TABLE "public"."payment_types" ALTER COLUMN "id" ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME "public"."payment_types_id_seq"
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);

CREATE TABLE IF NOT EXISTS "public"."payments" (
    "payment_id" bigint NOT NULL,
    "created_at" timestamp with time zone DEFAULT "now"(),
    "tenant_file_id" bigint,
    "property_id" bigint,
    "date" timestamp with time zone,
    "amount" numeric,
    "sender" "uuid",
    "receiver" "uuid",
    "type" "text",
    "status" "text",
    "note" "text",
    "payment_type_id" bigint,
    "beneficiary_account" "jsonb",
    "application_id" bigint
);

ALTER TABLE "public"."payments" OWNER TO "postgres";

COMMENT ON COLUMN "public"."payments"."payment_id" IS 'PK';

COMMENT ON COLUMN "public"."payments"."tenant_file_id" IS 'FK -> tenant_files';

COMMENT ON COLUMN "public"."payments"."property_id" IS 'FK -> properties';

ALTER TABLE "public"."payments" ALTER COLUMN "payment_id" ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME "public"."payments_payment_id_seq"
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);

CREATE TABLE IF NOT EXISTS "public"."profile_settings" (
    "id" bigint NOT NULL,
    "created_at" timestamp with time zone DEFAULT "now"(),
    "alerts_property_push" boolean,
    "alerts_property_email" boolean,
    "alerts_tenant_search_push" boolean,
    "alerts_tenant_search_email" boolean,
    "alerts_tenant_search_sms" boolean,
    "alerts_finances_push" boolean,
    "alerts_finances_email" boolean,
    "alerts_finances_sms" boolean,
    "alerts_admin_documents_push" boolean,
    "alerts_admin_documents_email" boolean,
    "alerts_incidents_push" boolean,
    "alerts_incidents_email" boolean,
    "alerts_incidents_sms" boolean,
    "alerts_avantages_push" boolean,
    "alerts_avantages_email" boolean,
    "alerts_settings_push" boolean,
    "alerts_settings_email" boolean,
    "profile_id" "uuid"
);

ALTER TABLE "public"."profile_settings" OWNER TO "postgres";

COMMENT ON COLUMN "public"."profile_settings"."profile_id" IS 'FK -> profiles';

ALTER TABLE "public"."profile_settings" ALTER COLUMN "id" ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME "public"."profile_settings_id_seq"
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);

CREATE TABLE IF NOT EXISTS "public"."profiles" (
    "profile_id" "uuid" NOT NULL,
    "updated_at" timestamp with time zone,
    "first_name" "text",
    "last_name" "text",
    "avatar_url" "text" DEFAULT 'https://w7.pngwing.com/pngs/505/761/png-transparent-login-computer-icons-avatar-icon-monochrome-black-silhouette.png'::"text",
    "type" "text" DEFAULT ''::"text",
    "phone_number" "text",
    "email" "text",
    "receive_newsletter" boolean,
    "housing_address" "text",
    "number_of_rooms" smallint,
    "multiple_housings" boolean,
    "num_of_housings" smallint DEFAULT '1'::smallint,
    "housing_pinel" boolean,
    "housing_rent" smallint,
    "housing_surface" smallint,
    "onboarding_completed" boolean DEFAULT false,
    "furnished_housing" "text",
    "housing_or_room_renting" "text",
    "tenant_search" "text",
    "housings_managers" "text"[],
    "first_connection" boolean DEFAULT true,
    "last_active_dashboard" "text",
    "housings_infos" "text",
    "availability" "text",
    "to_be_deleted" boolean DEFAULT false,
    "housing_availability" "text",
    "special_needs_due_to_situation" "text",
    "most_important_factor" "text",
    "hear_about_dreamkeys" "text",
    "hear_about_dreamkeys_other" "text",
    "promotionnal_code" boolean,
    "the_promotionnal_code" "text",
    "quote_tenant_search_service" "text" DEFAULT 'STANDARD'::"text",
    "quote_complete_rental_management_service" "text" DEFAULT 'STANDARD'::"text",
    "quote_unpaid_rent_insurance_service" "text" DEFAULT 'STANDARD'::"text",
    "owner_status" "text" DEFAULT 'Mono-propriétaire'::"text",
    "postal_address" "text",
    "execute_contract" boolean DEFAULT true,
    "company_name" "text",
    "siren_number" "text",
    "company_postal_address" "text",
    "last_mandate_id" bigint,
    "rib" "jsonb",
    "last_onboarding_page" "text" DEFAULT '/user/owner/onboarding/your-property'::"text" NOT NULL,
    "current_create_property_page" "text" DEFAULT '/user/owner/properties/create/your-property'::"text" NOT NULL,
    "first_visit_second_dashboard" boolean DEFAULT true,
    "created_at" timestamp with time zone DEFAULT "now"() NOT NULL,
    "onboarding_metadata" "jsonb",
    "sponsor_id" "text",
    "referral_code" "text"
);

ALTER TABLE "public"."profiles" OWNER TO "postgres";

COMMENT ON TABLE "public"."profiles" IS 'user details';

COMMENT ON COLUMN "public"."profiles"."profile_id" IS 'PK, FK -> auth.users';

COMMENT ON COLUMN "public"."profiles"."type" IS '''tenant'' | ''owner'' | ''manager'' | ''root'', if NULL ask to choose between ''tenant'' & ''owner''';

COMMENT ON COLUMN "public"."profiles"."last_active_dashboard" IS 'owner/tenant/admin';

COMMENT ON COLUMN "public"."profiles"."onboarding_metadata" IS 'for onboarding "save & quit"';

CREATE TABLE IF NOT EXISTS "public"."properties" (
    "property_id" bigint NOT NULL,
    "created_at" timestamp with time zone DEFAULT "now"(),
    "owner_id" "uuid" NOT NULL,
    "address" "text" DEFAULT ''::"text" NOT NULL,
    "geo_coords" "jsonb",
    "price" numeric,
    "surface" bigint DEFAULT '0'::bigint NOT NULL,
    "construction_year" bigint,
    "floor_count" bigint,
    "floor_nb" bigint,
    "has_garage" boolean DEFAULT true NOT NULL,
    "has_terrace" boolean,
    "has_cellar" boolean,
    "has_elevator" boolean,
    "property_meta" "jsonb",
    "property_medias" "jsonb"[],
    "details" "text",
    "floor" "text" DEFAULT ''::"text",
    "property_manager_type" "text" DEFAULT ''::"text",
    "agency_name" "text",
    "agency_address" "text",
    "agent_fullname" "text",
    "agent_phone_number" "text",
    "agent_email" "text",
    "agency_mandate_cancellation_step" "text",
    "when_to_contact_previous_agency" "text",
    "when_to_terminate_current_mandate" "text",
    "mandate_signature_date" timestamp with time zone,
    "forget_mandate_signature_date" boolean DEFAULT false NOT NULL,
    "announcement_is_created" boolean DEFAULT false,
    "furnished" "text" DEFAULT ''::"text",
    "number_of_rooms" "text",
    "mandate_id" bigint,
    "pinel" boolean DEFAULT false,
    "rent" numeric DEFAULT '0'::numeric NOT NULL,
    "tenant_search" "text" DEFAULT ''::"text",
    "housing_or_room_renting" "text" DEFAULT ''::"text",
    "availability" "text" DEFAULT ''::"text",
    "published" boolean DEFAULT false,
    "webpage_title" "text",
    "webpage_description" "text",
    "reference" integer NOT NULL,
    "charges" numeric,
    "general_features" "jsonb" DEFAULT '{"floor": null, "cellar": null, "garage": null, "parking": null, "elevator": null, "security": null, "lease_term": null, "rental_fees": null, "PMR_accessible": true, "security_deposit": null, "roommate_accepted": null}'::"jsonb",
    "webpage_slug" "text",
    "charges_details" "jsonb" DEFAULT '{"gas": null, "garbage": null, "heating": null, "janitor": null, "elevator": null, "internet": null, "hot_water": null, "household": null, "electricity": null, "charges_types": null, "running_water": null, "maintenance_of_common_areas": null}'::"jsonb",
    "furniture_and_equipment" "jsonb" DEFAULT '{"bedding": {"sofa_bed": null, "double_bed": null, "single_bed": null}, "kitchen": {"oven": null, "plates": null, "freezer": null, "microwave": null, "dishwasher": null, "refrigerator": null}, "equipment": {"intercom": null, "letter_box": null, "separate_toilet": null, "washing_machine": null, "machine_connection": null}, "furnishings": {"tv": null, "desk": null, "sofa": null, "table": null, "chairs": null, "dressing_room": null}}'::"jsonb",
    "energy_expenses" "jsonb" DEFAULT '{"emission": {"letter": null, "number": null}, "consumption": {"letter": null, "number": null}, "heating_system": null, "type_of_heating": null}'::"jsonb",
    "measures" "jsonb" DEFAULT '{"ceiling_height": null, "double_glazing": null, "humidity_level": null, "num_of_windows": null, "main_orientation": null, "openplan_apartment": null, "opposite_side_nature": null, "distance_from_opposite_side": null, "sound_intensity_with_windows_open": null, "sound_intensity_with_windows_closed": null}'::"jsonb",
    "nearby_transports" "jsonb"[],
    "is_rented" boolean DEFAULT false,
    "monthly_payment_status" "jsonb" DEFAULT '{"note": null, "status": null}'::"jsonb",
    "publication_date" timestamp with time zone,
    "featured" boolean DEFAULT false,
    "property_photos" "jsonb"[],
    "property_videos" "jsonb"[],
    "property_virtual_visits" "jsonb"[],
    "property_plans" "jsonb"[],
    "rent_duration_min" integer,
    "rent_duration_max" integer,
    "webpage_subtitle" "text",
    "room_count" integer,
    "has_insurance" boolean,
    "owner_commentary" "text",
    "dreamkeys_offer_id" "public"."dreamkeys_offer"
);

ALTER TABLE "public"."properties" OWNER TO "postgres";

COMMENT ON TABLE "public"."properties" IS 'biens/apparts';

COMMENT ON COLUMN "public"."properties"."property_id" IS 'PK';

COMMENT ON COLUMN "public"."properties"."owner_id" IS 'FK -> profiles';

COMMENT ON COLUMN "public"."properties"."geo_coords" IS 'geographic coordinates : { longitude, latitude }';

COMMENT ON COLUMN "public"."properties"."floor_count" IS 'number of floors';

COMMENT ON COLUMN "public"."properties"."floor_nb" IS 'which floor the properties is at';

COMMENT ON COLUMN "public"."properties"."has_cellar" IS 'has cave, underground, ...';

COMMENT ON COLUMN "public"."properties"."property_meta" IS 'property metadata to store various useful information';

COMMENT ON COLUMN "public"."properties"."property_medias" IS '{ image_filename, description }';

COMMENT ON COLUMN "public"."properties"."property_manager_type" IS 'PERSON | AGENCY | NOBODY';

COMMENT ON COLUMN "public"."properties"."agency_mandate_cancellation_step" IS 'AgencyMandateCancellationSteps( TODO | INPROGRESS | DONE )';

COMMENT ON COLUMN "public"."properties"."when_to_contact_previous_agency" IS 'WhenToContactPreviousAgency( NOW | LATER )';

COMMENT ON COLUMN "public"."properties"."when_to_terminate_current_mandate" IS 'WhenToTerminateCurrentMandate( ASAP | LATER )';

COMMENT ON COLUMN "public"."properties"."furnished" IS 'enum PropertyStates';

COMMENT ON COLUMN "public"."properties"."number_of_rooms" IS '"1", "2", "3", "4", "5+", "studio"';

COMMENT ON COLUMN "public"."properties"."property_photos" IS '{ image_filepath, description }';

COMMENT ON COLUMN "public"."properties"."property_videos" IS '{ image_filepath, description }';

COMMENT ON COLUMN "public"."properties"."property_virtual_visits" IS '{ image_filepath, description }';

COMMENT ON COLUMN "public"."properties"."property_plans" IS '{ image_filepath, description }';

COMMENT ON COLUMN "public"."properties"."rent_duration_min" IS 'minimum rent duration in month';

COMMENT ON COLUMN "public"."properties"."rent_duration_max" IS 'maximum rent duration in month';

COMMENT ON COLUMN "public"."properties"."webpage_subtitle" IS 'ex : T3 - 1 salle de bain - 1 cuisine - Proche du métro';

COMMENT ON COLUMN "public"."properties"."room_count" IS 'Room count';

COMMENT ON COLUMN "public"."properties"."has_insurance" IS '"assurance loyer impayés"';

COMMENT ON COLUMN "public"."properties"."owner_commentary" IS 'commentaire du proprio';

COMMENT ON COLUMN "public"."properties"."dreamkeys_offer_id" IS '(might become an FK if needed)';

CREATE TABLE IF NOT EXISTS "public"."properties_documents" (
    "created_at" timestamp with time zone DEFAULT "now"(),
    "owner_identity_card_path" "text",
    "owner_identity_card_status" boolean,
    "owner_rib_path" "text",
    "owner_rib_status" boolean,
    "property_documents_id" bigint NOT NULL,
    "sci_path" "text",
    "sci_status" boolean,
    "kbis_path" "text",
    "kbis_status" boolean,
    "title_deed_path" "text",
    "title_deed_status" boolean,
    "housing_insurance_path" "text",
    "housing_insurance_status" boolean,
    "last_statement_of_charges_path" "text",
    "last_statement_of_charges_status" boolean,
    "last_call_for_funds_path" "text",
    "last_call_for_funds_status" boolean,
    "rules_of_co_ownership_path" "text",
    "rules_of_co_ownership_status" boolean,
    "last_property_tax_path" "text",
    "last_property_tax_status" boolean,
    "property_id" bigint NOT NULL,
    "energy_diagnostic_path" "text",
    "energy_diagnostic_status" boolean,
    "energy_diagnostic_updated_at" timestamp with time zone,
    "rules_of_co_ownership_updated_at" timestamp with time zone,
    "last_property_tax_updated_at" timestamp with time zone,
    "last_call_for_funds_updated_at" timestamp with time zone,
    "last_statement_of_charges_updated_at" timestamp with time zone,
    "housing_insurance_updated_at" timestamp with time zone,
    "title_deed_updated_at" timestamp with time zone,
    "kbis_updated_at" timestamp with time zone,
    "sci_updated_at" timestamp with time zone,
    "owner_rib_updated_at" timestamp with time zone,
    "owner_identity_card_updated_at" timestamp with time zone,
    "energy_diagnostic_details" "text",
    "rules_of_co_ownership_details" "text",
    "last_property_tax_details" "text",
    "last_call_for_funds_details" "text",
    "last_statement_of_charges_details" "text",
    "housing_insurance_details" "text",
    "title_deed_details" "text",
    "kbis_details" "text",
    "sci_details" "text",
    "owner_rib_details" "text",
    "owner_identity_card_details" "text",
    "state_of_risks_and_pollution_path" "text",
    "state_of_risks_and_pollution_status" boolean,
    "state_of_risks_and_pollution_updated_at" timestamp with time zone,
    "state_of_risks_and_pollution_details" "text",
    "certificate_of_actual_living_space_path" "text",
    "certificate_of_actual_living_space_status" boolean,
    "certificate_of_actual_living_space_updated_at" timestamp with time zone,
    "certificate_of_actual_living_space_details" "text",
    "asbestos_diagnosis_private_parts_path" "text",
    "asbestos_diagnosis_private_parts_status" boolean,
    "asbestos_diagnosis_private_parts_updated_at" timestamp with time zone,
    "asbestos_diagnosis_private_parts_details" "text",
    "lead_exposure_risk_report_path" "text",
    "lead_exposure_risk_report_status" boolean,
    "lead_exposure_risk_report_updated_at" timestamp with time zone,
    "lead_exposure_risk_report_details" "text",
    "condition_of_interior_electrical_installations_path" "text",
    "condition_of_interior_electrical_installations_status" boolean,
    "condition_of_interior_electrical_installations_updated_at" timestamp with time zone,
    "condition_of_interior_electrical_installations_details" "text",
    "state_of_interior_gas_installations_path" "text",
    "state_of_interior_gas_installations_status" boolean,
    "state_of_interior_gas_installations_updated_at" timestamp with time zone,
    "state_of_interior_gas_installations_details" "text",
    "current_lease_path" "text",
    "current_lease_status" boolean,
    "current_lease_updated_at" timestamp with time zone,
    "current_lease_details" "text",
    "management_mandate_path" "text",
    "management_mandate_status" boolean,
    "management_mandate_updated_at" timestamp with time zone,
    "management_mandate_details" "text",
    "legal_representatives_mandate_path" "text",
    "legal_representatives_mandate_status" boolean,
    "legal_representatives_mandate_updated_at" timestamp with time zone,
    "legal_representatives_mandate_details" "text",
    "title_deeds_mandate_path" "text",
    "title_deeds_mandate_status" boolean,
    "title_deeds_mandate_updated_at" timestamp with time zone,
    "title_deeds_mandate_details" "text",
    "other_document_mandate_path" "text",
    "other_document_mandate_status" boolean,
    "other_document_mandate_updated_at" timestamp with time zone,
    "other_document_mandate_details" "text",
    "rejects_reasons" "jsonb",
    "owner_identity_card_verso_path" "text",
    "owner_identity_card_verso_status" boolean,
    "owner_identity_card_verso_details" "text",
    "owner_identity_card_verso_updated_at" timestamp with time zone,
    "no_sci" boolean,
    "no_kbis" boolean,
    "no_last_call_for_funds" boolean,
    "no_rules_of_co_ownership" boolean
);

ALTER TABLE "public"."properties_documents" OWNER TO "postgres";

COMMENT ON COLUMN "public"."properties_documents"."property_documents_id" IS 'PK';

COMMENT ON COLUMN "public"."properties_documents"."property_id" IS 'FK -> properties';

ALTER TABLE "public"."properties_documents" ALTER COLUMN "property_documents_id" ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME "public"."properties_documents_property_documents_id_seq"
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);

ALTER TABLE "public"."properties_documents" ALTER COLUMN "property_id" ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME "public"."properties_documents_property_id_seq"
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);

ALTER TABLE "public"."mandates" ALTER COLUMN "id" ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME "public"."properties_mandates_id_seq"
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);

ALTER TABLE "public"."properties" ALTER COLUMN "property_id" ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME "public"."properties_property_id_seq"
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);

CREATE TABLE IF NOT EXISTS "public"."signatories" (
    "id" bigint NOT NULL,
    "created_at" timestamp with time zone DEFAULT "now"() NOT NULL,
    "mandate_id" bigint,
    "first_name" "text" DEFAULT ''::"text" NOT NULL,
    "last_name" "text" DEFAULT ''::"text" NOT NULL,
    "postal_address" "text" DEFAULT ''::"text" NOT NULL,
    "updated_at" timestamp with time zone,
    "email" "text" DEFAULT ''::"text" NOT NULL
);

ALTER TABLE "public"."signatories" OWNER TO "postgres";

ALTER TABLE "public"."signatories" ALTER COLUMN "id" ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME "public"."signatories_id_seq"
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);

CREATE TABLE IF NOT EXISTS "public"."sponsorship" (
    "id" integer NOT NULL,
    "user_id" "uuid" NOT NULL,
    "sponsor_id" "uuid" NOT NULL,
    "referral_code" character varying(255) NOT NULL,
    "sponsor_type" character varying(255) NOT NULL,
    "treated" boolean NOT NULL,
    "created_at" timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    "deleted_at" timestamp without time zone,
    "updated_at" timestamp without time zone
);

ALTER TABLE "public"."sponsorship" OWNER TO "postgres";

CREATE SEQUENCE IF NOT EXISTS "public"."sponsorship_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;

ALTER TABLE "public"."sponsorship_id_seq" OWNER TO "postgres";

ALTER SEQUENCE "public"."sponsorship_id_seq" OWNED BY "public"."sponsorship"."id";

CREATE TABLE IF NOT EXISTS "public"."tenant_files" (
    "tenant_file_id" bigint NOT NULL,
    "created_at" timestamp with time zone DEFAULT "now"(),
    "user_id" "uuid" NOT NULL,
    "rental_start_date" timestamp with time zone,
    "rental_end_date" timestamp with time zone,
    "tenant_type" "text",
    "prefered_move_in_timescope" "text",
    "previous_city" "text",
    "previous_lessor_type" "text",
    "previous_lessor_fullname" "text",
    "previous_lessor_email" "text",
    "previous_lessor_phone_number" "text",
    "rental_composition" "text",
    "prefered_rental_duration" "text",
    "number_of_adults" numeric DEFAULT '0'::numeric NOT NULL,
    "number_of_children" numeric DEFAULT '0'::numeric NOT NULL,
    "number_of_roommates" numeric DEFAULT '0'::numeric NOT NULL,
    "previous_lessor_firstname" "text",
    "previous_lessor_lastname" "text",
    "file_is_complete" boolean
);

ALTER TABLE "public"."tenant_files" OWNER TO "postgres";

COMMENT ON TABLE "public"."tenant_files" IS 'dossiers locataires';

COMMENT ON COLUMN "public"."tenant_files"."tenant_file_id" IS 'PK';

COMMENT ON COLUMN "public"."tenant_files"."user_id" IS 'FK -> profiles';

COMMENT ON COLUMN "public"."tenant_files"."tenant_type" IS 'SOLO | COUPLE | FAMILY | COTENANT';

COMMENT ON COLUMN "public"."tenant_files"."prefered_move_in_timescope" IS 'BEFORE_ONE_WEEK | ONE_TWO_WEEK | BEFORE_ONE_MONTH | AFTER_ONE_MONTH';

COMMENT ON COLUMN "public"."tenant_files"."previous_lessor_type" IS 'RELATION | AGENCY | OWNER';

ALTER TABLE "public"."tenant_files" ALTER COLUMN "tenant_file_id" ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME "public"."tenant_files_tenant_file_id_seq"
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);

CREATE TABLE IF NOT EXISTS "public"."tenants" (
    "tenant_id" "uuid" DEFAULT "extensions"."uuid_generate_v4"() NOT NULL,
    "created_at" timestamp with time zone DEFAULT "now"(),
    "tenant_file_id" bigint NOT NULL,
    "tenant_type" "text" NOT NULL,
    "firstname" "text",
    "lastname" "text",
    "email" "text",
    "phone_number" "text",
    "place_of_birth" "text",
    "date_of_birth" timestamp with time zone,
    "professional_situation" "text",
    "salary" double precision,
    "job_title" "text",
    "job_start_date" timestamp with time zone,
    "company_name" "text",
    "additional_informations" "text",
    "tenant_situation" "text",
    "nationality" "text",
    "identity_card_path" "text",
    "identity_card_status" boolean,
    "proof_of_residence_path" "text",
    "proof_of_residence_status" boolean,
    "host_identity_card_path" "text",
    "host_identity_card_status" boolean,
    "work_certificate_path" "text",
    "work_certificate_status" boolean,
    "proof_of_income_path" "text",
    "proof_of_income_status" boolean,
    "tax_notice_path" "text",
    "tax_notice_status" boolean,
    "job_start_end" timestamp with time zone,
    "trial_period" boolean,
    "completion_date_of_study" timestamp with time zone,
    "residence_permit_duration" "text",
    "date_of_creation" timestamp with time zone,
    "rcs_number" "text",
    "identity_card_medias" "jsonb"[],
    "identity_card_medias_missing" "text",
    "proof_of_residence_medias" "jsonb"[],
    "proof_of_residence_medias_missing" "text",
    "work_certificate_medias" "jsonb"[],
    "work_certificate_medias_missing" "text",
    "proof_of_income_medias" "jsonb"[],
    "proof_of_income_medias_missing" "text",
    "tax_notice_medias" "jsonb"[],
    "tax_notice_medias_missing" "text",
    "other_document_status" boolean,
    "other_document_medias" "jsonb"[],
    "other_document_medias_missing" "text",
    "file_is_complete" boolean,
    "number_of_incomplete_documents" bigint,
    "documents_rejects_reasons" "jsonb"
);

ALTER TABLE "public"."tenants" OWNER TO "postgres";

COMMENT ON TABLE "public"."tenants" IS 'locataires d''un dossier locatif';

COMMENT ON COLUMN "public"."tenants"."tenant_id" IS 'PK';

COMMENT ON COLUMN "public"."tenants"."tenant_file_id" IS 'FK -> tenant_files';

COMMENT ON COLUMN "public"."tenants"."tenant_type" IS 'PERSON | SOCIETY';

COMMENT ON COLUMN "public"."tenants"."lastname" IS 'nullable if type == society';

COMMENT ON COLUMN "public"."tenants"."professional_situation" IS 'INDEPENDANT | CDI | ...[TO_BE_DEFINED]';

COMMENT ON COLUMN "public"."tenants"."tenant_situation" IS 'TENANT | OWNER | RENT_FREE';

COMMENT ON COLUMN "public"."tenants"."nationality" IS 'TRI-gram';

CREATE TABLE IF NOT EXISTS "public"."users_admin" (
    "id" bigint NOT NULL,
    "created_at" timestamp with time zone DEFAULT "now"() NOT NULL,
    "profile_id" "uuid",
    "has_admin_access" boolean
);

ALTER TABLE "public"."users_admin" OWNER TO "postgres";

ALTER TABLE "public"."users_admin" ALTER COLUMN "id" ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME "public"."users_admin_id_seq"
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);

ALTER TABLE ONLY "public"."sponsorship" ALTER COLUMN "id" SET DEFAULT "nextval"('"public"."sponsorship_id_seq"'::"regclass");

ALTER TABLE ONLY "public"."alerts"
    ADD CONSTRAINT "alerts_pkey" PRIMARY KEY ("alert_id");

ALTER TABLE ONLY "public"."applications"
    ADD CONSTRAINT "applications_pkey" PRIMARY KEY ("application_id");

ALTER TABLE ONLY "public"."guarantors"
    ADD CONSTRAINT "guarantors_pkey" PRIMARY KEY ("guarantor_id");

ALTER TABLE ONLY "public"."interventions"
    ADD CONSTRAINT "interventions_pkey" PRIMARY KEY ("intervention_id");

ALTER TABLE ONLY "public"."mandates"
    ADD CONSTRAINT "mandates_id_key" UNIQUE ("id");

ALTER TABLE ONLY "public"."mandates_legacy"
    ADD CONSTRAINT "mandates_pkey" PRIMARY KEY ("id");

ALTER TABLE ONLY "public"."notifications"
    ADD CONSTRAINT "notifications_pkey" PRIMARY KEY ("id");

ALTER TABLE ONLY "public"."payment_types"
    ADD CONSTRAINT "payment_types_pkey" PRIMARY KEY ("id");

ALTER TABLE ONLY "public"."payments"
    ADD CONSTRAINT "payments_pkey" PRIMARY KEY ("payment_id");

ALTER TABLE ONLY "public"."profile_settings"
    ADD CONSTRAINT "profile_settings_pkey" PRIMARY KEY ("id");

ALTER TABLE ONLY "public"."profile_settings"
    ADD CONSTRAINT "profile_settings_profile_id_key" UNIQUE ("profile_id");

ALTER TABLE ONLY "public"."profiles"
    ADD CONSTRAINT "profiles_pkey" PRIMARY KEY ("profile_id");

ALTER TABLE ONLY "public"."profiles"
    ADD CONSTRAINT "profiles_referral_code_key" UNIQUE ("referral_code");

ALTER TABLE ONLY "public"."properties_documents"
    ADD CONSTRAINT "properties_documents_pkey" PRIMARY KEY ("property_documents_id");

ALTER TABLE ONLY "public"."mandates"
    ADD CONSTRAINT "properties_mandates_pkey" PRIMARY KEY ("id");

ALTER TABLE ONLY "public"."properties"
    ADD CONSTRAINT "properties_pkey" PRIMARY KEY ("property_id");

ALTER TABLE ONLY "public"."signatories"
    ADD CONSTRAINT "signatories_pkey" PRIMARY KEY ("id");

ALTER TABLE ONLY "public"."sponsorship"
    ADD CONSTRAINT "sponsorship_pkey" PRIMARY KEY ("id");

ALTER TABLE ONLY "public"."tenant_files"
    ADD CONSTRAINT "tenant_files_pkey" PRIMARY KEY ("tenant_file_id");

ALTER TABLE ONLY "public"."tenants"
    ADD CONSTRAINT "tenants_pkey" PRIMARY KEY ("tenant_id");

ALTER TABLE ONLY "public"."users_admin"
    ADD CONSTRAINT "users_admin_pkey" PRIMARY KEY ("id");

CREATE OR REPLACE TRIGGER "after_profile_insert" AFTER INSERT ON "public"."profiles" FOR EACH ROW EXECUTE FUNCTION "public"."create_tenant_file"();

CREATE OR REPLACE TRIGGER "before_profile_changes" BEFORE DELETE OR UPDATE OF "avatar_url" ON "public"."profiles" FOR EACH ROW EXECUTE FUNCTION "public"."delete_old_avatar"();

ALTER TABLE "public"."profiles" DISABLE TRIGGER "before_profile_changes";

CREATE OR REPLACE TRIGGER "handle_new_property" AFTER INSERT ON "public"."properties" FOR EACH ROW EXECUTE FUNCTION "public"."create_property_document"();

CREATE OR REPLACE TRIGGER "notify_new_intervention" AFTER INSERT ON "public"."interventions" FOR EACH ROW EXECUTE FUNCTION "supabase_functions"."http_request"('https://ezlhcvvqaeitbwmocmyf.functions.supabase.co/test', 'POST', '{"Content-type":"application/json","Authorization":"Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV6bGhjdnZxYWVpdGJ3bW9jbXlmIiwicm9sZSI6ImFub24iLCJpYXQiOjE2NzgzNzMzMzAsImV4cCI6MTk5Mzk0OTMzMH0.z7aGwYROj-ab4AFgOk_e-LzHqs0qbJ8kYcWyNxchsE0"}', '{}', '1000');

CREATE OR REPLACE TRIGGER "send_user_notifications" AFTER INSERT ON "public"."notifications" FOR EACH ROW EXECUTE FUNCTION "supabase_functions"."http_request"('https://ezlhcvvqaeitbwmocmyf.functions.supabase.co/handle_new_notification', 'POST', '{"Content-type":"application/json","Authorization":"Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV6bGhjdnZxYWVpdGJ3bW9jbXlmIiwicm9sZSI6ImFub24iLCJpYXQiOjE2NzgzNzMzMzAsImV4cCI6MTk5Mzk0OTMzMH0.z7aGwYROj-ab4AFgOk_e-LzHqs0qbJ8kYcWyNxchsE0"}', '{}', '1000');

CREATE OR REPLACE TRIGGER "trigger_create_mandate_and_update_profile" AFTER INSERT ON "public"."profiles" FOR EACH ROW EXECUTE FUNCTION "public"."create_mandate_and_update_profile"();

ALTER TABLE "public"."profiles" DISABLE TRIGGER "trigger_create_mandate_and_update_profile";

ALTER TABLE ONLY "public"."applications"
    ADD CONSTRAINT "applications_property_id_fkey" FOREIGN KEY ("property_id") REFERENCES "public"."properties"("property_id") ON UPDATE CASCADE ON DELETE CASCADE;

ALTER TABLE ONLY "public"."applications"
    ADD CONSTRAINT "applications_tenant_file_id_fkey" FOREIGN KEY ("tenant_file_id") REFERENCES "public"."tenant_files"("tenant_file_id") ON UPDATE CASCADE ON DELETE CASCADE;

ALTER TABLE ONLY "public"."guarantors"
    ADD CONSTRAINT "guarantors_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenants"("tenant_id") ON UPDATE CASCADE ON DELETE CASCADE;

ALTER TABLE ONLY "public"."interventions"
    ADD CONSTRAINT "interventions_payment_id_fkey" FOREIGN KEY ("payment_id") REFERENCES "public"."payments"("payment_id") ON UPDATE CASCADE ON DELETE SET NULL;

ALTER TABLE ONLY "public"."interventions"
    ADD CONSTRAINT "interventions_property_id_fkey" FOREIGN KEY ("property_id") REFERENCES "public"."properties"("property_id") ON UPDATE CASCADE ON DELETE CASCADE;

ALTER TABLE ONLY "public"."interventions"
    ADD CONSTRAINT "interventions_tenant_file_id_fkey" FOREIGN KEY ("tenant_file_id") REFERENCES "public"."tenant_files"("tenant_file_id") ON UPDATE CASCADE ON DELETE CASCADE;

ALTER TABLE ONLY "public"."mandates_legacy"
    ADD CONSTRAINT "mandates_profile_id_fkey" FOREIGN KEY ("profile_id") REFERENCES "public"."profiles"("profile_id");

ALTER TABLE ONLY "public"."mandates"
    ADD CONSTRAINT "mandates_profile_id_fkey1" FOREIGN KEY ("profile_id") REFERENCES "public"."profiles"("profile_id") ON UPDATE CASCADE ON DELETE SET NULL;

ALTER TABLE ONLY "public"."mandates"
    ADD CONSTRAINT "mandates_property_id_fkey" FOREIGN KEY ("property_id") REFERENCES "public"."properties"("property_id") ON UPDATE CASCADE ON DELETE SET NULL;

ALTER TABLE ONLY "public"."notifications"
    ADD CONSTRAINT "notifications_application_id_fkey" FOREIGN KEY ("application_id") REFERENCES "public"."applications"("application_id") ON UPDATE CASCADE ON DELETE SET DEFAULT;

ALTER TABLE ONLY "public"."notifications"
    ADD CONSTRAINT "notifications_gurantor_id_fkey" FOREIGN KEY ("gurantor_id") REFERENCES "public"."guarantors"("guarantor_id") ON UPDATE CASCADE ON DELETE SET DEFAULT;

ALTER TABLE ONLY "public"."notifications"
    ADD CONSTRAINT "notifications_intervention_id_fkey" FOREIGN KEY ("intervention_id") REFERENCES "public"."interventions"("intervention_id") ON UPDATE CASCADE ON DELETE SET DEFAULT;

ALTER TABLE ONLY "public"."notifications"
    ADD CONSTRAINT "notifications_payment_id_fkey" FOREIGN KEY ("payment_id") REFERENCES "public"."payments"("payment_id") ON UPDATE CASCADE ON DELETE SET DEFAULT;

ALTER TABLE ONLY "public"."notifications"
    ADD CONSTRAINT "notifications_profile_id_fkey" FOREIGN KEY ("profile_id") REFERENCES "public"."profiles"("profile_id") ON UPDATE CASCADE ON DELETE SET DEFAULT;

ALTER TABLE ONLY "public"."notifications"
    ADD CONSTRAINT "notifications_property_document_id_fkey" FOREIGN KEY ("property_document_id") REFERENCES "public"."properties_documents"("property_documents_id") ON UPDATE CASCADE ON DELETE SET DEFAULT;

ALTER TABLE ONLY "public"."notifications"
    ADD CONSTRAINT "notifications_property_id_fkey" FOREIGN KEY ("property_id") REFERENCES "public"."properties"("property_id") ON UPDATE CASCADE ON DELETE SET DEFAULT;

ALTER TABLE ONLY "public"."notifications"
    ADD CONSTRAINT "notifications_tenant_file_id_fkey" FOREIGN KEY ("tenant_file_id") REFERENCES "public"."tenant_files"("tenant_file_id") ON UPDATE CASCADE ON DELETE SET DEFAULT;

ALTER TABLE ONLY "public"."notifications"
    ADD CONSTRAINT "notifications_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenants"("tenant_id") ON UPDATE CASCADE ON DELETE SET DEFAULT;

ALTER TABLE ONLY "public"."payments"
    ADD CONSTRAINT "payments_application_id_fkey" FOREIGN KEY ("application_id") REFERENCES "public"."applications"("application_id") ON UPDATE CASCADE ON DELETE SET DEFAULT;

ALTER TABLE ONLY "public"."payments"
    ADD CONSTRAINT "payments_payment_type_id_fkey" FOREIGN KEY ("payment_type_id") REFERENCES "public"."payment_types"("id") ON UPDATE CASCADE ON DELETE SET DEFAULT;

ALTER TABLE ONLY "public"."payments"
    ADD CONSTRAINT "payments_property_id_fkey" FOREIGN KEY ("property_id") REFERENCES "public"."properties"("property_id") ON UPDATE CASCADE ON DELETE SET DEFAULT;

ALTER TABLE ONLY "public"."payments"
    ADD CONSTRAINT "payments_tenant_file_id_fkey" FOREIGN KEY ("tenant_file_id") REFERENCES "public"."tenant_files"("tenant_file_id") ON UPDATE CASCADE ON DELETE SET DEFAULT;

ALTER TABLE ONLY "public"."profile_settings"
    ADD CONSTRAINT "profile_settings_profile_id_fkey" FOREIGN KEY ("profile_id") REFERENCES "public"."profiles"("profile_id") ON UPDATE CASCADE ON DELETE CASCADE;

ALTER TABLE ONLY "public"."profiles"
    ADD CONSTRAINT "profiles_last_mandate_id_fkey" FOREIGN KEY ("last_mandate_id") REFERENCES "public"."mandates_legacy"("id") ON UPDATE CASCADE ON DELETE SET DEFAULT;

ALTER TABLE ONLY "public"."profiles"
    ADD CONSTRAINT "profiles_profile_id_fkey" FOREIGN KEY ("profile_id") REFERENCES "auth"."users"("id");

ALTER TABLE ONLY "public"."properties_documents"
    ADD CONSTRAINT "properties_documents_property_id_fkey" FOREIGN KEY ("property_id") REFERENCES "public"."properties"("property_id") ON UPDATE CASCADE ON DELETE CASCADE;

ALTER TABLE ONLY "public"."properties"
    ADD CONSTRAINT "properties_mandate_id_fkey" FOREIGN KEY ("mandate_id") REFERENCES "public"."mandates_legacy"("id") ON UPDATE CASCADE ON DELETE SET DEFAULT;

ALTER TABLE ONLY "public"."properties"
    ADD CONSTRAINT "properties_owner_id_fkey" FOREIGN KEY ("owner_id") REFERENCES "public"."profiles"("profile_id") ON UPDATE CASCADE ON DELETE CASCADE;

ALTER TABLE ONLY "public"."signatories"
    ADD CONSTRAINT "signatories_mandate_id_fkey" FOREIGN KEY ("mandate_id") REFERENCES "public"."mandates_legacy"("id") ON UPDATE CASCADE ON DELETE CASCADE;

ALTER TABLE ONLY "public"."sponsorship"
    ADD CONSTRAINT "sponsorship_sponsor_id_fkey" FOREIGN KEY ("sponsor_id") REFERENCES "public"."profiles"("profile_id") ON UPDATE CASCADE ON DELETE CASCADE;

ALTER TABLE ONLY "public"."sponsorship"
    ADD CONSTRAINT "sponsorship_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "public"."profiles"("profile_id") ON UPDATE CASCADE ON DELETE CASCADE;

ALTER TABLE ONLY "public"."tenant_files"
    ADD CONSTRAINT "tenant_files_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "public"."profiles"("profile_id") ON UPDATE CASCADE ON DELETE CASCADE;

ALTER TABLE ONLY "public"."tenants"
    ADD CONSTRAINT "tenants_tenant_file_id_fkey" FOREIGN KEY ("tenant_file_id") REFERENCES "public"."tenant_files"("tenant_file_id") ON UPDATE CASCADE ON DELETE CASCADE;

ALTER TABLE ONLY "public"."users_admin"
    ADD CONSTRAINT "users_admin_profile_id_fkey" FOREIGN KEY ("profile_id") REFERENCES "public"."profiles"("profile_id") ON UPDATE CASCADE ON DELETE CASCADE;

CREATE POLICY "Enable ALL for users based on profile_id" ON "public"."notifications" USING ((("auth"."uid"() = "profile_id") OR ("auth"."uid"() IN ( SELECT "profiles"."profile_id"
   FROM "public"."profiles"
  WHERE ("profiles"."type" = ANY (ARRAY['root'::"text", 'manager'::"text"]))))));

CREATE POLICY "Enable access for users based on ownership or profile type" ON "public"."interventions" USING ((("auth"."uid"() IN ( SELECT "properties"."owner_id"
   FROM "public"."properties"
  WHERE ("properties"."property_id" = "interventions"."property_id"))) OR ("auth"."uid"() IN ( SELECT "profiles"."profile_id"
   FROM "public"."profiles"
  WHERE ("profiles"."type" = ANY (ARRAY['root'::"text", 'manager'::"text"]))))));

CREATE POLICY "Enable delete for admins only" ON "public"."mandates" FOR DELETE USING (("auth"."uid"() IN ( SELECT "profiles"."profile_id"
   FROM "public"."profiles"
  WHERE ("profiles"."type" = ANY (ARRAY['root'::"text", 'manager'::"text"])))));

CREATE POLICY "Enable delete for users based on user_id" ON "public"."profiles" FOR DELETE USING (("auth"."uid"() = "profile_id"));

CREATE POLICY "Enable delete for users based on user_id" ON "public"."properties" FOR DELETE USING (("auth"."uid"() = "owner_id"));

CREATE POLICY "Enable delete for users based on user_id" ON "public"."tenant_files" FOR DELETE USING (("auth"."uid"() = "user_id"));

CREATE POLICY "Enable delete for users owning the property" ON "public"."properties_documents" FOR DELETE USING ((("auth"."uid"() IN ( SELECT "profiles"."profile_id"
   FROM "public"."profiles"
  WHERE (("profiles"."profile_id" = "auth"."uid"()) AND ("profiles"."type" = ANY (ARRAY['root'::"text", 'manager'::"text"]))))) OR ("auth"."uid"() IN ( SELECT "properties"."owner_id"
   FROM "public"."properties"
  WHERE ("properties"."property_id" = "properties_documents"."property_id")))));

CREATE POLICY "Enable insert for authenticated  and type owner users" ON "public"."properties_documents" FOR INSERT TO "authenticated" WITH CHECK ((("auth"."uid"() IN ( SELECT "profiles"."profile_id"
   FROM "public"."profiles"
  WHERE (("profiles"."profile_id" = "auth"."uid"()) AND ("profiles"."type" = ANY (ARRAY['root'::"text", 'manager'::"text"]))))) OR ("auth"."uid"() IN ( SELECT "properties"."owner_id"
   FROM "public"."properties"
  WHERE ("properties"."property_id" = "properties_documents"."property_id")))));

CREATE POLICY "Enable insert for authenticated users only" ON "public"."properties" FOR INSERT TO "authenticated" WITH CHECK (true);

CREATE POLICY "Enable insert for authenticated users only" ON "public"."tenant_files" FOR INSERT TO "authenticated" WITH CHECK (true);

CREATE POLICY "Enable insert for authenticated users only" ON "public"."users_admin" FOR INSERT TO "authenticated", "service_role", "supabase_admin" WITH CHECK (true);

CREATE POLICY "Enable insert for users based on user_id" ON "public"."mandates" FOR INSERT WITH CHECK ((("auth"."uid"() = "profile_id") OR ("auth"."uid"() IN ( SELECT "profiles"."profile_id"
   FROM "public"."profiles"
  WHERE ("profiles"."type" = ANY (ARRAY['root'::"text", 'manager'::"text"]))))));

CREATE POLICY "Enable read access for all users" ON "public"."properties" FOR SELECT USING (true);

CREATE POLICY "Enable read for users based on user_id" ON "public"."mandates" FOR SELECT USING ((("auth"."uid"() = "profile_id") OR ("auth"."uid"() IN ( SELECT "profiles"."profile_id"
   FROM "public"."profiles"
  WHERE ("profiles"."type" = ANY (ARRAY['root'::"text", 'manager'::"text"]))))));

CREATE POLICY "Enable select for users based on tenant_id" ON "public"."tenant_files" FOR SELECT USING (("auth"."uid"() = "user_id"));

CREATE POLICY "Enable select for users owning the property" ON "public"."properties_documents" FOR SELECT USING ((("auth"."uid"() IN ( SELECT "profiles"."profile_id"
   FROM "public"."profiles"
  WHERE (("profiles"."profile_id" = "auth"."uid"()) AND ("profiles"."type" = ANY (ARRAY['root'::"text", 'manager'::"text"]))))) OR ("auth"."uid"() IN ( SELECT "properties"."owner_id"
   FROM "public"."properties"
  WHERE ("properties"."property_id" = "properties_documents"."property_id")))));

CREATE POLICY "Enable update for authenticated users only" ON "public"."tenant_files" FOR UPDATE USING (("auth"."uid"() = "user_id")) WITH CHECK (("auth"."uid"() = "user_id"));

CREATE POLICY "Enable update for properties based on owner_id" ON "public"."properties" FOR UPDATE USING (("auth"."uid"() = "owner_id")) WITH CHECK (("auth"."uid"() = "owner_id"));

CREATE POLICY "Enable update for users based on user_id" ON "public"."mandates" FOR UPDATE USING ((("auth"."uid"() = "profile_id") OR ("auth"."uid"() IN ( SELECT "profiles"."profile_id"
   FROM "public"."profiles"
  WHERE ("profiles"."type" = ANY (ARRAY['root'::"text", 'manager'::"text"]))))));

CREATE POLICY "Enable update for users owning the property" ON "public"."properties_documents" FOR UPDATE USING ((("auth"."uid"() IN ( SELECT "profiles"."profile_id"
   FROM "public"."profiles"
  WHERE (("profiles"."profile_id" = "auth"."uid"()) AND ("profiles"."type" = ANY (ARRAY['root'::"text", 'manager'::"text"]))))) OR ("auth"."uid"() IN ( SELECT "properties"."owner_id"
   FROM "public"."properties"
  WHERE ("properties"."property_id" = "properties_documents"."property_id")))));

CREATE POLICY "Public profiles are viewable by everyone." ON "public"."profiles" FOR SELECT USING (true);

CREATE POLICY "Users can insert their own profile." ON "public"."profiles" FOR INSERT WITH CHECK (("auth"."uid"() = "profile_id"));

CREATE POLICY "Users can update own profile." ON "public"."profiles" FOR UPDATE USING (("auth"."uid"() = "profile_id"));

ALTER TABLE "public"."alerts" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."profile_settings" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."users_admin" ENABLE ROW LEVEL SECURITY;

ALTER PUBLICATION "supabase_realtime" OWNER TO "postgres";

ALTER PUBLICATION "supabase_realtime" ADD TABLE ONLY "public"."notifications";

ALTER PUBLICATION "supabase_realtime" ADD TABLE ONLY "public"."properties";

GRANT USAGE ON SCHEMA "public" TO "postgres";
GRANT USAGE ON SCHEMA "public" TO "anon";
GRANT USAGE ON SCHEMA "public" TO "authenticated";
GRANT USAGE ON SCHEMA "public" TO "service_role";

GRANT ALL ON FUNCTION "public"."create_mandate_and_update_profile"() TO "anon";
GRANT ALL ON FUNCTION "public"."create_mandate_and_update_profile"() TO "authenticated";
GRANT ALL ON FUNCTION "public"."create_mandate_and_update_profile"() TO "service_role";

GRANT ALL ON FUNCTION "public"."create_property_document"() TO "anon";
GRANT ALL ON FUNCTION "public"."create_property_document"() TO "authenticated";
GRANT ALL ON FUNCTION "public"."create_property_document"() TO "service_role";

GRANT ALL ON FUNCTION "public"."create_tenant_file"() TO "anon";
GRANT ALL ON FUNCTION "public"."create_tenant_file"() TO "authenticated";
GRANT ALL ON FUNCTION "public"."create_tenant_file"() TO "service_role";

GRANT ALL ON FUNCTION "public"."delete_avatar"("avatar_url" "text", OUT "status" integer, OUT "content" character varying) TO "anon";
GRANT ALL ON FUNCTION "public"."delete_avatar"("avatar_url" "text", OUT "status" integer, OUT "content" character varying) TO "authenticated";
GRANT ALL ON FUNCTION "public"."delete_avatar"("avatar_url" "text", OUT "status" integer, OUT "content" character varying) TO "service_role";

GRANT ALL ON FUNCTION "public"."delete_old_avatar"() TO "anon";
GRANT ALL ON FUNCTION "public"."delete_old_avatar"() TO "authenticated";
GRANT ALL ON FUNCTION "public"."delete_old_avatar"() TO "service_role";

GRANT ALL ON FUNCTION "public"."delete_old_profile"() TO "anon";
GRANT ALL ON FUNCTION "public"."delete_old_profile"() TO "authenticated";
GRANT ALL ON FUNCTION "public"."delete_old_profile"() TO "service_role";

GRANT ALL ON FUNCTION "public"."delete_storage_object"("bucket" "text", "object" "text", OUT "status" integer, OUT "content" character varying) TO "anon";
GRANT ALL ON FUNCTION "public"."delete_storage_object"("bucket" "text", "object" "text", OUT "status" integer, OUT "content" character varying) TO "authenticated";
GRANT ALL ON FUNCTION "public"."delete_storage_object"("bucket" "text", "object" "text", OUT "status" integer, OUT "content" character varying) TO "service_role";

GRANT ALL ON FUNCTION "public"."get_annual_benefit_for_owner"("p_owner_id" "uuid") TO "anon";
GRANT ALL ON FUNCTION "public"."get_annual_benefit_for_owner"("p_owner_id" "uuid") TO "authenticated";
GRANT ALL ON FUNCTION "public"."get_annual_benefit_for_owner"("p_owner_id" "uuid") TO "service_role";

GRANT ALL ON FUNCTION "public"."get_application_by_id"("p_application_id" bigint) TO "anon";
GRANT ALL ON FUNCTION "public"."get_application_by_id"("p_application_id" bigint) TO "authenticated";
GRANT ALL ON FUNCTION "public"."get_application_by_id"("p_application_id" bigint) TO "service_role";

GRANT ALL ON FUNCTION "public"."get_applications_by_property"("p_webpage_slug" "text") TO "anon";
GRANT ALL ON FUNCTION "public"."get_applications_by_property"("p_webpage_slug" "text") TO "authenticated";
GRANT ALL ON FUNCTION "public"."get_applications_by_property"("p_webpage_slug" "text") TO "service_role";

GRANT ALL ON FUNCTION "public"."get_current_monthly_benefit_for_owner"("p_owner_id" "uuid") TO "anon";
GRANT ALL ON FUNCTION "public"."get_current_monthly_benefit_for_owner"("p_owner_id" "uuid") TO "authenticated";
GRANT ALL ON FUNCTION "public"."get_current_monthly_benefit_for_owner"("p_owner_id" "uuid") TO "service_role";

GRANT ALL ON FUNCTION "public"."get_interventions"() TO "anon";
GRANT ALL ON FUNCTION "public"."get_interventions"() TO "authenticated";
GRANT ALL ON FUNCTION "public"."get_interventions"() TO "service_role";

GRANT ALL ON FUNCTION "public"."get_interventions_by_tenant_file"("p_tenant_file_id" bigint) TO "anon";
GRANT ALL ON FUNCTION "public"."get_interventions_by_tenant_file"("p_tenant_file_id" bigint) TO "authenticated";
GRANT ALL ON FUNCTION "public"."get_interventions_by_tenant_file"("p_tenant_file_id" bigint) TO "service_role";

GRANT ALL ON TABLE "public"."mandates_legacy" TO "anon";
GRANT ALL ON TABLE "public"."mandates_legacy" TO "authenticated";
GRANT ALL ON TABLE "public"."mandates_legacy" TO "service_role";

GRANT ALL ON FUNCTION "public"."get_mandate"("p_property_id" bigint) TO "anon";
GRANT ALL ON FUNCTION "public"."get_mandate"("p_property_id" bigint) TO "authenticated";
GRANT ALL ON FUNCTION "public"."get_mandate"("p_property_id" bigint) TO "service_role";

GRANT ALL ON FUNCTION "public"."get_owner_applications_by_property"("p_webpage_slug" "text", "p_owner_id" "uuid") TO "anon";
GRANT ALL ON FUNCTION "public"."get_owner_applications_by_property"("p_webpage_slug" "text", "p_owner_id" "uuid") TO "authenticated";
GRANT ALL ON FUNCTION "public"."get_owner_applications_by_property"("p_webpage_slug" "text", "p_owner_id" "uuid") TO "service_role";

GRANT ALL ON FUNCTION "public"."get_owner_properties_with_applications"("owner_uuid" "uuid") TO "anon";
GRANT ALL ON FUNCTION "public"."get_owner_properties_with_applications"("owner_uuid" "uuid") TO "authenticated";
GRANT ALL ON FUNCTION "public"."get_owner_properties_with_applications"("owner_uuid" "uuid") TO "service_role";

GRANT ALL ON FUNCTION "public"."get_owner_properties_with_applications_summaries"("owner_uuid" "uuid") TO "anon";
GRANT ALL ON FUNCTION "public"."get_owner_properties_with_applications_summaries"("owner_uuid" "uuid") TO "authenticated";
GRANT ALL ON FUNCTION "public"."get_owner_properties_with_applications_summaries"("owner_uuid" "uuid") TO "service_role";

GRANT ALL ON FUNCTION "public"."get_payments_by_application_id_by_period"("p_application_id" bigint, "p_start_date" timestamp with time zone, "p_end_date" timestamp with time zone) TO "anon";
GRANT ALL ON FUNCTION "public"."get_payments_by_application_id_by_period"("p_application_id" bigint, "p_start_date" timestamp with time zone, "p_end_date" timestamp with time zone) TO "authenticated";
GRANT ALL ON FUNCTION "public"."get_payments_by_application_id_by_period"("p_application_id" bigint, "p_start_date" timestamp with time zone, "p_end_date" timestamp with time zone) TO "service_role";

GRANT ALL ON FUNCTION "public"."get_properties_with_applications"() TO "anon";
GRANT ALL ON FUNCTION "public"."get_properties_with_applications"() TO "authenticated";
GRANT ALL ON FUNCTION "public"."get_properties_with_applications"() TO "service_role";

GRANT ALL ON FUNCTION "public"."get_properties_with_applications_summaries"() TO "anon";
GRANT ALL ON FUNCTION "public"."get_properties_with_applications_summaries"() TO "authenticated";
GRANT ALL ON FUNCTION "public"."get_properties_with_applications_summaries"() TO "service_role";

GRANT ALL ON FUNCTION "public"."get_property_applications_summary"("p_property_id" bigint) TO "anon";
GRANT ALL ON FUNCTION "public"."get_property_applications_summary"("p_property_id" bigint) TO "authenticated";
GRANT ALL ON FUNCTION "public"."get_property_applications_summary"("p_property_id" bigint) TO "service_role";

GRANT ALL ON FUNCTION "public"."get_signed_mandates_with_properties"("p_profile_id" "uuid") TO "anon";
GRANT ALL ON FUNCTION "public"."get_signed_mandates_with_properties"("p_profile_id" "uuid") TO "authenticated";
GRANT ALL ON FUNCTION "public"."get_signed_mandates_with_properties"("p_profile_id" "uuid") TO "service_role";

GRANT ALL ON FUNCTION "public"."get_user_annual_profit_by_datetime"("p_user_id" "uuid", "p_start_datetime" timestamp with time zone, "p_end_datetime" timestamp with time zone) TO "anon";
GRANT ALL ON FUNCTION "public"."get_user_annual_profit_by_datetime"("p_user_id" "uuid", "p_start_datetime" timestamp with time zone, "p_end_datetime" timestamp with time zone) TO "authenticated";
GRANT ALL ON FUNCTION "public"."get_user_annual_profit_by_datetime"("p_user_id" "uuid", "p_start_datetime" timestamp with time zone, "p_end_datetime" timestamp with time zone) TO "service_role";

GRANT ALL ON FUNCTION "public"."get_user_annually_profit"("p_user_id" "uuid", "p_year" timestamp without time zone) TO "anon";
GRANT ALL ON FUNCTION "public"."get_user_annually_profit"("p_user_id" "uuid", "p_year" timestamp without time zone) TO "authenticated";
GRANT ALL ON FUNCTION "public"."get_user_annually_profit"("p_user_id" "uuid", "p_year" timestamp without time zone) TO "service_role";

GRANT ALL ON FUNCTION "public"."get_user_current_application_count"("p_user_id" "uuid") TO "anon";
GRANT ALL ON FUNCTION "public"."get_user_current_application_count"("p_user_id" "uuid") TO "authenticated";
GRANT ALL ON FUNCTION "public"."get_user_current_application_count"("p_user_id" "uuid") TO "service_role";

GRANT ALL ON FUNCTION "public"."get_user_current_intervention_count"("p_user_id" "uuid") TO "anon";
GRANT ALL ON FUNCTION "public"."get_user_current_intervention_count"("p_user_id" "uuid") TO "authenticated";
GRANT ALL ON FUNCTION "public"."get_user_current_intervention_count"("p_user_id" "uuid") TO "service_role";

GRANT ALL ON FUNCTION "public"."get_user_gains"("p_user_id" "uuid") TO "anon";
GRANT ALL ON FUNCTION "public"."get_user_gains"("p_user_id" "uuid") TO "authenticated";
GRANT ALL ON FUNCTION "public"."get_user_gains"("p_user_id" "uuid") TO "service_role";

GRANT ALL ON FUNCTION "public"."get_user_interventions"("p_user_id" "uuid") TO "anon";
GRANT ALL ON FUNCTION "public"."get_user_interventions"("p_user_id" "uuid") TO "authenticated";
GRANT ALL ON FUNCTION "public"."get_user_interventions"("p_user_id" "uuid") TO "service_role";

GRANT ALL ON FUNCTION "public"."get_user_monthly_gains"("p_user_id" "uuid", "p_month" timestamp without time zone) TO "anon";
GRANT ALL ON FUNCTION "public"."get_user_monthly_gains"("p_user_id" "uuid", "p_month" timestamp without time zone) TO "authenticated";
GRANT ALL ON FUNCTION "public"."get_user_monthly_gains"("p_user_id" "uuid", "p_month" timestamp without time zone) TO "service_role";

GRANT ALL ON FUNCTION "public"."get_user_monthly_gains_by_property"("p_user_id" "uuid", "p_month" timestamp without time zone, "p_property_id" integer) TO "anon";
GRANT ALL ON FUNCTION "public"."get_user_monthly_gains_by_property"("p_user_id" "uuid", "p_month" timestamp without time zone, "p_property_id" integer) TO "authenticated";
GRANT ALL ON FUNCTION "public"."get_user_monthly_gains_by_property"("p_user_id" "uuid", "p_month" timestamp without time zone, "p_property_id" integer) TO "service_role";

GRANT ALL ON FUNCTION "public"."get_user_monthly_profit"("p_user_id" "uuid", "p_month" timestamp without time zone) TO "anon";
GRANT ALL ON FUNCTION "public"."get_user_monthly_profit"("p_user_id" "uuid", "p_month" timestamp without time zone) TO "authenticated";
GRANT ALL ON FUNCTION "public"."get_user_monthly_profit"("p_user_id" "uuid", "p_month" timestamp without time zone) TO "service_role";

GRANT ALL ON FUNCTION "public"."get_user_monthly_profit_by_datetime"("p_user_id" "uuid", "p_start_datetime" timestamp with time zone, "p_end_datetime" timestamp with time zone) TO "anon";
GRANT ALL ON FUNCTION "public"."get_user_monthly_profit_by_datetime"("p_user_id" "uuid", "p_start_datetime" timestamp with time zone, "p_end_datetime" timestamp with time zone) TO "authenticated";
GRANT ALL ON FUNCTION "public"."get_user_monthly_profit_by_datetime"("p_user_id" "uuid", "p_start_datetime" timestamp with time zone, "p_end_datetime" timestamp with time zone) TO "service_role";

GRANT ALL ON FUNCTION "public"."get_user_monthly_profit_by_property"("p_user_id" "uuid", "p_month" timestamp without time zone, "p_property_id" integer) TO "anon";
GRANT ALL ON FUNCTION "public"."get_user_monthly_profit_by_property"("p_user_id" "uuid", "p_month" timestamp without time zone, "p_property_id" integer) TO "authenticated";
GRANT ALL ON FUNCTION "public"."get_user_monthly_profit_by_property"("p_user_id" "uuid", "p_month" timestamp without time zone, "p_property_id" integer) TO "service_role";

GRANT ALL ON FUNCTION "public"."get_user_monthly_profits_by_period"("user_id" "uuid", "start_date" timestamp without time zone, "end_date" timestamp without time zone) TO "anon";
GRANT ALL ON FUNCTION "public"."get_user_monthly_profits_by_period"("user_id" "uuid", "start_date" timestamp without time zone, "end_date" timestamp without time zone) TO "authenticated";
GRANT ALL ON FUNCTION "public"."get_user_monthly_profits_by_period"("user_id" "uuid", "start_date" timestamp without time zone, "end_date" timestamp without time zone) TO "service_role";

GRANT ALL ON FUNCTION "public"."get_user_profile"("p_user_id" "uuid") TO "anon";
GRANT ALL ON FUNCTION "public"."get_user_profile"("p_user_id" "uuid") TO "authenticated";
GRANT ALL ON FUNCTION "public"."get_user_profile"("p_user_id" "uuid") TO "service_role";

GRANT ALL ON FUNCTION "public"."get_user_properties_payments_by_month"("p_user_id" "uuid", "p_month" timestamp without time zone) TO "anon";
GRANT ALL ON FUNCTION "public"."get_user_properties_payments_by_month"("p_user_id" "uuid", "p_month" timestamp without time zone) TO "authenticated";
GRANT ALL ON FUNCTION "public"."get_user_properties_payments_by_month"("p_user_id" "uuid", "p_month" timestamp without time zone) TO "service_role";

GRANT ALL ON FUNCTION "public"."get_user_spendings"("p_user_id" "uuid") TO "anon";
GRANT ALL ON FUNCTION "public"."get_user_spendings"("p_user_id" "uuid") TO "authenticated";
GRANT ALL ON FUNCTION "public"."get_user_spendings"("p_user_id" "uuid") TO "service_role";

GRANT ALL ON FUNCTION "public"."get_validated_application_for_property"("p_property_id" bigint, "p_owner_id" "uuid") TO "anon";
GRANT ALL ON FUNCTION "public"."get_validated_application_for_property"("p_property_id" bigint, "p_owner_id" "uuid") TO "authenticated";
GRANT ALL ON FUNCTION "public"."get_validated_application_for_property"("p_property_id" bigint, "p_owner_id" "uuid") TO "service_role";

GRANT ALL ON FUNCTION "public"."handle_new_user"() TO "anon";
GRANT ALL ON FUNCTION "public"."handle_new_user"() TO "authenticated";
GRANT ALL ON FUNCTION "public"."handle_new_user"() TO "service_role";

GRANT ALL ON FUNCTION "public"."verify_user_password"("password" "text") TO "anon";
GRANT ALL ON FUNCTION "public"."verify_user_password"("password" "text") TO "authenticated";
GRANT ALL ON FUNCTION "public"."verify_user_password"("password" "text") TO "service_role";

GRANT ALL ON TABLE "public"."alerts" TO "anon";
GRANT ALL ON TABLE "public"."alerts" TO "authenticated";
GRANT ALL ON TABLE "public"."alerts" TO "service_role";

GRANT ALL ON SEQUENCE "public"."alerts_alert_id_seq" TO "anon";
GRANT ALL ON SEQUENCE "public"."alerts_alert_id_seq" TO "authenticated";
GRANT ALL ON SEQUENCE "public"."alerts_alert_id_seq" TO "service_role";

GRANT ALL ON TABLE "public"."applications" TO "anon";
GRANT ALL ON TABLE "public"."applications" TO "authenticated";
GRANT ALL ON TABLE "public"."applications" TO "service_role";

GRANT ALL ON SEQUENCE "public"."applications_application_id_seq" TO "anon";
GRANT ALL ON SEQUENCE "public"."applications_application_id_seq" TO "authenticated";
GRANT ALL ON SEQUENCE "public"."applications_application_id_seq" TO "service_role";

GRANT ALL ON TABLE "public"."guarantors" TO "anon";
GRANT ALL ON TABLE "public"."guarantors" TO "authenticated";
GRANT ALL ON TABLE "public"."guarantors" TO "service_role";

GRANT ALL ON TABLE "public"."interventions" TO "anon";
GRANT ALL ON TABLE "public"."interventions" TO "authenticated";
GRANT ALL ON TABLE "public"."interventions" TO "service_role";

GRANT ALL ON SEQUENCE "public"."interventions_id_seq" TO "anon";
GRANT ALL ON SEQUENCE "public"."interventions_id_seq" TO "authenticated";
GRANT ALL ON SEQUENCE "public"."interventions_id_seq" TO "service_role";

GRANT ALL ON TABLE "public"."mandates" TO "anon";
GRANT ALL ON TABLE "public"."mandates" TO "authenticated";
GRANT ALL ON TABLE "public"."mandates" TO "service_role";

GRANT ALL ON SEQUENCE "public"."mandates_id_seq" TO "anon";
GRANT ALL ON SEQUENCE "public"."mandates_id_seq" TO "authenticated";
GRANT ALL ON SEQUENCE "public"."mandates_id_seq" TO "service_role";

GRANT ALL ON TABLE "public"."notifications" TO "anon";
GRANT ALL ON TABLE "public"."notifications" TO "authenticated";
GRANT ALL ON TABLE "public"."notifications" TO "service_role";

GRANT ALL ON TABLE "public"."payment_types" TO "anon";
GRANT ALL ON TABLE "public"."payment_types" TO "authenticated";
GRANT ALL ON TABLE "public"."payment_types" TO "service_role";

GRANT ALL ON SEQUENCE "public"."payment_types_id_seq" TO "anon";
GRANT ALL ON SEQUENCE "public"."payment_types_id_seq" TO "authenticated";
GRANT ALL ON SEQUENCE "public"."payment_types_id_seq" TO "service_role";

GRANT ALL ON TABLE "public"."payments" TO "anon";
GRANT ALL ON TABLE "public"."payments" TO "authenticated";
GRANT ALL ON TABLE "public"."payments" TO "service_role";

GRANT ALL ON SEQUENCE "public"."payments_payment_id_seq" TO "anon";
GRANT ALL ON SEQUENCE "public"."payments_payment_id_seq" TO "authenticated";
GRANT ALL ON SEQUENCE "public"."payments_payment_id_seq" TO "service_role";

GRANT ALL ON TABLE "public"."profile_settings" TO "anon";
GRANT ALL ON TABLE "public"."profile_settings" TO "authenticated";
GRANT ALL ON TABLE "public"."profile_settings" TO "service_role";

GRANT ALL ON SEQUENCE "public"."profile_settings_id_seq" TO "anon";
GRANT ALL ON SEQUENCE "public"."profile_settings_id_seq" TO "authenticated";
GRANT ALL ON SEQUENCE "public"."profile_settings_id_seq" TO "service_role";

GRANT ALL ON TABLE "public"."profiles" TO "anon";
GRANT ALL ON TABLE "public"."profiles" TO "authenticated";
GRANT ALL ON TABLE "public"."profiles" TO "service_role";

GRANT ALL ON TABLE "public"."properties" TO "anon";
GRANT ALL ON TABLE "public"."properties" TO "authenticated";
GRANT ALL ON TABLE "public"."properties" TO "service_role";

GRANT ALL ON TABLE "public"."properties_documents" TO "anon";
GRANT ALL ON TABLE "public"."properties_documents" TO "authenticated";
GRANT ALL ON TABLE "public"."properties_documents" TO "service_role";

GRANT ALL ON SEQUENCE "public"."properties_documents_property_documents_id_seq" TO "anon";
GRANT ALL ON SEQUENCE "public"."properties_documents_property_documents_id_seq" TO "authenticated";
GRANT ALL ON SEQUENCE "public"."properties_documents_property_documents_id_seq" TO "service_role";

GRANT ALL ON SEQUENCE "public"."properties_documents_property_id_seq" TO "anon";
GRANT ALL ON SEQUENCE "public"."properties_documents_property_id_seq" TO "authenticated";
GRANT ALL ON SEQUENCE "public"."properties_documents_property_id_seq" TO "service_role";

GRANT ALL ON SEQUENCE "public"."properties_mandates_id_seq" TO "anon";
GRANT ALL ON SEQUENCE "public"."properties_mandates_id_seq" TO "authenticated";
GRANT ALL ON SEQUENCE "public"."properties_mandates_id_seq" TO "service_role";

GRANT ALL ON SEQUENCE "public"."properties_property_id_seq" TO "anon";
GRANT ALL ON SEQUENCE "public"."properties_property_id_seq" TO "authenticated";
GRANT ALL ON SEQUENCE "public"."properties_property_id_seq" TO "service_role";

GRANT ALL ON TABLE "public"."signatories" TO "anon";
GRANT ALL ON TABLE "public"."signatories" TO "authenticated";
GRANT ALL ON TABLE "public"."signatories" TO "service_role";

GRANT ALL ON SEQUENCE "public"."signatories_id_seq" TO "anon";
GRANT ALL ON SEQUENCE "public"."signatories_id_seq" TO "authenticated";
GRANT ALL ON SEQUENCE "public"."signatories_id_seq" TO "service_role";

GRANT ALL ON TABLE "public"."sponsorship" TO "anon";
GRANT ALL ON TABLE "public"."sponsorship" TO "authenticated";
GRANT ALL ON TABLE "public"."sponsorship" TO "service_role";

GRANT ALL ON SEQUENCE "public"."sponsorship_id_seq" TO "anon";
GRANT ALL ON SEQUENCE "public"."sponsorship_id_seq" TO "authenticated";
GRANT ALL ON SEQUENCE "public"."sponsorship_id_seq" TO "service_role";

GRANT ALL ON TABLE "public"."tenant_files" TO "anon";
GRANT ALL ON TABLE "public"."tenant_files" TO "authenticated";
GRANT ALL ON TABLE "public"."tenant_files" TO "service_role";

GRANT ALL ON SEQUENCE "public"."tenant_files_tenant_file_id_seq" TO "anon";
GRANT ALL ON SEQUENCE "public"."tenant_files_tenant_file_id_seq" TO "authenticated";
GRANT ALL ON SEQUENCE "public"."tenant_files_tenant_file_id_seq" TO "service_role";

GRANT ALL ON TABLE "public"."tenants" TO "anon";
GRANT ALL ON TABLE "public"."tenants" TO "authenticated";
GRANT ALL ON TABLE "public"."tenants" TO "service_role";

GRANT ALL ON TABLE "public"."users_admin" TO "anon";
GRANT ALL ON TABLE "public"."users_admin" TO "authenticated";
GRANT ALL ON TABLE "public"."users_admin" TO "service_role";

GRANT ALL ON SEQUENCE "public"."users_admin_id_seq" TO "anon";
GRANT ALL ON SEQUENCE "public"."users_admin_id_seq" TO "authenticated";
GRANT ALL ON SEQUENCE "public"."users_admin_id_seq" TO "service_role";

ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON SEQUENCES  TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON SEQUENCES  TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON SEQUENCES  TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON SEQUENCES  TO "service_role";

ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON FUNCTIONS  TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON FUNCTIONS  TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON FUNCTIONS  TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON FUNCTIONS  TO "service_role";

ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON TABLES  TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON TABLES  TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON TABLES  TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON TABLES  TO "service_role";

RESET ALL;
