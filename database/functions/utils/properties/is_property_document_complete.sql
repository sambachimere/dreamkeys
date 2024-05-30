DROP FUNCTION IF EXISTS public.is_property_document_complete;

CREATE OR REPLACE FUNCTION public.is_property_document_complete(
  p_property_id int
) RETURNS boolean AS $is_property_document_complete$
BEGIN
  RETURN (
    SELECT (
        energy_diagnostic_status
        AND state_of_risks_and_pollution_status
        AND certificate_of_actual_living_space_status
        AND asbestos_diagnosis_private_parts_status
        AND lead_exposure_risk_report_status
        AND condition_of_interior_electrical_installations_status
        AND state_of_interior_gas_installations_status
        AND housing_insurance_status
        AND last_property_tax_status
        AND last_statement_of_charges_status
        AND owner_identity_card_status
        AND owner_identity_card_verso_status
        AND owner_rib_status
        AND title_deed_status
      ) AS is_complete
    FROM properties_documents
    WHERE property_id = p_property_id
  );
END;
$is_property_document_complete$
