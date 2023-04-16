DROP FUNCTION IF EXISTS public.create_property_document;

CREATE OR REPLACE FUNCTION public.create_property_document()
RETURNS trigger
AS $create_property_document$
BEGIN
    INSERT INTO public.properties_documents (
        property_id
    ) VALUES (
        NEW.property_id
    );

    RETURN NEW;
END;
$create_property_document$ LANGUAGE plpgsql SECURITY DEFINER;