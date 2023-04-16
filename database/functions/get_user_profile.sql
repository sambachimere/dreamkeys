DROP FUNCTION IF EXISTS public.get_user_profile;

CREATE OR REPLACE FUNCTION public.get_user_profile (
    p_user_id uuid
)
RETURNS table (
      profile_id uuid
    , updated_at timestamp with time zone
    , type text
    , first_name text
    , last_name text
    , avatar_url text
    , email character varying
    , raw_user_meta_data jsonb
) AS $get_user_profile$
BEGIN
    RETURN QUERY (
        SELECT
              profiles.profile_id
            , profiles.updated_at
            , profiles.type
            , profiles.first_name
            , profiles.last_name
            , profiles.avatar_url
            , users.email
            , users.raw_user_meta_data
        FROM
            public.profiles AS profiles
        LEFT JOIN auth.users AS users
            ON users.id = profiles.profile_id
        WHERE
            profiles.profile_id = p_user_id
    );
END;
$get_user_profile$ LANGUAGE plpgsql SECURITY DEFINER;