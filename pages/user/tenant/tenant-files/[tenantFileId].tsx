import {
  Guarantors,
  createGuarantor,
  deleteGuarantorById,
  getGuarantorsByTenantFileId,
  updateGuarantor,
} from "@/services/GuarantorService";
import { TenantFiles, getTenantFileById } from "@/services/TenantFilesService";
import { Tenants, createTenant, deleteTenantById, getTenantsByTenantFileId, updateTenant } from "@/services/TenantService";
import { GuarantorTypes } from "@/types/database/GuarantorTypes";
import { ProfessionalSituations } from "@/types/database/ProfessionalSituations";
import { TenantSituations } from "@/types/database/TenantSituations";
import { TenantTypes } from "@/types/database/TenantTypes";
import type { NextPage } from "next";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

const INITIAL_TENANT_FORM: Tenants["Insert"] = {
  tenant_file_id: 0,
  tenant_type: "", //TenantTypes.PERSON,
  firstname: "",
  lastname: "",
  email: "",
  phone_number: "",
  date_of_birth: "",
  place_of_birth: "",
  professional_situation: "", //ProfessionalSituations.INDEPENDANT,
  employer_name: "",
  job_start_date: "",
  job_title: "",
  salary: 0,
  nationality: "",
  additional_informations: "",
  tenant_situation: "", //TenantSituations.RENT_FREE,
};

const INITIAL_GUARANTOR_FORM: Guarantors["Insert"] = {
  // guarantor_id: '',
  tenant_id: "",
  firstname: "",
  lastname: "",
  email: "",
  date_of_birth: "",
  phone_number: "",
  guarantor_situation: "",
  professional_situation: "",
  salary: 0,
  nationality: "",
  type: "",
  contract_ref: "",
  rcs_number: "",
  additional_informations: "",
};

const TenantFileDetails: NextPage = () => {
  const router = useRouter();
  const [tenantFile, setTenantFile] = useState<TenantFiles["Row"]>();
  const [tenants, setTenants] = useState<Tenants["Row"][]>([]);
  const [guarantors, setGuarantors] = useState<(Guarantors["Row"] & { tenants: Tenants["Row"] })[]>([]);

  const [tenantForm, setTenantForm] = useState<Tenants["Insert"]>({ ...INITIAL_TENANT_FORM });
  const [guarantorForm, setGuarantorForm] = useState<Guarantors["Insert"]>({ ...INITIAL_GUARANTOR_FORM });

  useEffect(() => {
    if (!router.query.tenantFileId) {
      return;
    }

    _initialLoad();
    setTenantForm((curr) => ({ ...curr, tenant_file_id: Number(router.query.tenantFileId) }));
  }, [router.query.tenantFileId]);

  async function _initialLoad() {
    getCurrentTenantFile();
    getTenants();
    getGuarantors();
  }

  async function getCurrentTenantFile() {
    if (!router.query.tenantFileId) {
      console.log("No tenantFileId");
      return;
    }

    const tenantFileId = Number(router.query.tenantFileId);
    const tenantFile = await getTenantFileById({ tenantFileId });
    setTenantFile(tenantFile);
  }

  async function getTenants() {
    if (!router.query.tenantFileId) {
      console.log("No tenantFileId");
      return;
    }

    const tenantFileId = router.query.tenantFileId;
    const tenants = await getTenantsByTenantFileId({ tenantFileId: tenantFileId as string });
    setTenants(tenants);
  }

  async function addNewTenant() {
    console.log("createTenant", tenantForm);
    await createTenant({ tenantFileId: tenantForm.tenant_file_id, tenant: tenantForm });
    _initialLoad();
  }

  async function getGuarantors() {
    if (!router.query.tenantFileId) {
      console.log("No tenantFileId");
      return;
    }

    const tenantFileId = router.query.tenantFileId;
    const guarantors = await getGuarantorsByTenantFileId({ tenantFileId: tenantFileId as string });

    console.log("guarantors", guarantors);
    setGuarantors(guarantors);
  }

  async function addNewGuarantor() {
    console.log("createGuarantor", guarantorForm);
    await createGuarantor({ guarantor: guarantorForm });
    _initialLoad();
  }

  return (
    <div className="flex flex-col p-4 space-y-2">
      <p>TenantFileDetails {router.query.tenantFileId}</p>

      <div className="flex flex-col p-4">
        <h2>Current tenant file</h2>

        <div className="flex flex-col p-4">
          <p>tenant_file_id: {tenantFile?.tenant_file_id}</p>
          <p>user_id: {tenantFile?.user_id}</p>
          <p>rental_start_date: {tenantFile?.rental_start_date}</p>
          <p>rental_end_date: {tenantFile?.rental_end_date}</p>
          <p>created_at: {tenantFile?.created_at}</p>
        </div>
      </div>

      <hr />

      <div>
        <h2>Add new tenant for this tenant file :</h2>

        <form className="flex flex-col">
          <div className="grid grid-cols-6 gap-2">
            <div>
              <label htmlFor="insert_tenant_file_id">tenant_file_id: number :</label>
              <input
                type="text"
                value={tenantForm.tenant_file_id}
                onChange={(e) => setTenantForm((curr) => ({ ...curr, tenant_file_id: Number(e.target.value) }))}
                disabled
              />
            </div>
            <div>
              <label htmlFor="insert_tenant_type">tenant_type: string :</label>
              <select
                id="insert_tenant_type"
                className="w-full h-10 rounded border border-[#FFF3] bg-[#0000]"
                value={tenantForm.tenant_type}
                onChange={(e) => setTenantForm((curr) => ({ ...curr, tenant_type: e.target.value }))}
              >
                <option className="text-black" value="">
                  Select an option
                </option>
                <option className="text-black" value={TenantTypes.PERSON}>
                  {TenantTypes.PERSON}
                </option>
                <option className="text-black" value={TenantTypes.SOCIETY}>
                  {TenantTypes.SOCIETY}
                </option>
              </select>
            </div>
            <div>
              <label htmlFor="insert_firstname">firstname: string :</label>
              <input
                type="text"
                value={tenantForm.firstname}
                onChange={(e) => setTenantForm((curr) => ({ ...curr, firstname: e.target.value }))}
              />
            </div>
            <div>
              <label htmlFor="insert_lastname">lastname?: string | null :</label>
              <input
                type="text"
                value={tenantForm.lastname}
                onChange={(e) => setTenantForm((curr) => ({ ...curr, lastname: e.target.value }))}
              />
            </div>
            <div>
              <label htmlFor="insert_email">email?: string | null :</label>
              <input
                type="text"
                value={tenantForm.email}
                onChange={(e) => setTenantForm((curr) => ({ ...curr, email: e.target.value }))}
              />
            </div>
            <div>
              <label htmlFor="insert_phone_number">phone_number?: string | null :</label>
              <input
                type="text"
                value={tenantForm.phone_number}
                onChange={(e) => setTenantForm((curr) => ({ ...curr, phone_number: e.target.value }))}
              />
            </div>
            <div>
              <label htmlFor="insert_date_of_birth">date_of_birth?: string | null :</label>
              <input
                type="date"
                value={tenantForm.date_of_birth}
                onChange={(e) => setTenantForm((curr) => ({ ...curr, date_of_birth: e.target.value }))}
              />
            </div>
            <div>
              <label htmlFor="insert_place_of_birth">place_of_birth?: string | null :</label>
              <input
                type="text"
                value={tenantForm.place_of_birth}
                onChange={(e) => setTenantForm((curr) => ({ ...curr, place_of_birth: e.target.value }))}
              />
            </div>
            <div>
              <label htmlFor="insert_nationality">nationality?: string | null :</label>
              <input
                type="text"
                value={tenantForm.nationality}
                onChange={(e) => setTenantForm((curr) => ({ ...curr, nationality: e.target.value }))}
              />
            </div>
            <div>
              <label htmlFor="insert_professional_situation">professional_situation: string :</label>
              <select
                id="insert_tenant_situation"
                className="w-full h-10 rounded border border-[#FFF3] bg-[#0000]"
                value={tenantForm.professional_situation}
                onChange={(e) => setTenantForm((curr) => ({ ...curr, professional_situation: e.target.value }))}
              >
                <option className="text-black" value="">
                  Select an option
                </option>
                <option className="text-black" value={ProfessionalSituations.CDI}>
                  {ProfessionalSituations.CDI}
                </option>
                <option className="text-black" value={ProfessionalSituations.INDEPENDANT}>
                  {ProfessionalSituations.INDEPENDANT}
                </option>
                <option className="text-black" value={ProfessionalSituations.INTERNSHIP}>
                  {ProfessionalSituations.INTERNSHIP}
                </option>
              </select>
            </div>
            <div>
              <label htmlFor="insert_employer_name">employer_name?: string | null :</label>
              <input
                type="text"
                value={tenantForm.employer_name}
                onChange={(e) => setTenantForm((curr) => ({ ...curr, employer_name: e.target.value }))}
              />
            </div>
            <div>
              <label htmlFor="insert_job_start_date">job_start_date?: string | null :</label>
              <input
                type="date"
                value={tenantForm.job_start_date}
                onChange={(e) => setTenantForm((curr) => ({ ...curr, job_start_date: e.target.value }))}
              />
            </div>
            <div>
              <label htmlFor="insert_job_title">job_title?: string | null :</label>
              <input
                type="text"
                value={tenantForm.job_title}
                onChange={(e) => setTenantForm((curr) => ({ ...curr, job_title: e.target.value }))}
              />
            </div>
            <div>
              <label htmlFor="insert_salary">salary?: number | null :</label>
              <input
                type="number"
                value={tenantForm.salary}
                onChange={(e) => setTenantForm((curr) => ({ ...curr, salary: Number(e.target.value) }))}
              />
            </div>
            <div>
              <label htmlFor="insert_additional_informations">additional_informations?: string | null :</label>
              <input
                type="text"
                value={tenantForm.additional_informations}
                onChange={(e) => setTenantForm((curr) => ({ ...curr, additional_informations: e.target.value }))}
              />
            </div>
            <div>
              <label htmlFor="insert_tenant_situation">tenant_situation?: string | null :</label>
              <select
                id="insert_tenant_situation"
                className="w-full h-10 rounded border border-[#FFF3] bg-[#0000]"
                value={tenantForm.tenant_situation}
                onChange={(e) => setTenantForm((curr) => ({ ...curr, tenant_situation: e.target.value }))}
              >
                <option className="text-black" value="">
                  Select an option
                </option>
                <option className="text-black" value={TenantSituations.OWNER}>
                  {TenantSituations.OWNER}
                </option>
                <option className="text-black" value={TenantSituations.RENT_FREE}>
                  {TenantSituations.RENT_FREE}
                </option>
                <option className="text-black" value={TenantSituations.TENANT}>
                  {TenantSituations.TENANT}
                </option>
              </select>
            </div>
          </div>

          <footer>
            <button className="" type="button" onClick={addNewTenant}>
              Add tenant
            </button>
          </footer>
        </form>
      </div>

      <div className="flex flex-col p-4">
        <h2>Tenants list for this tenant file :</h2>

        <div className="grid grid-cols-4">
          {tenants?.length > 0 ? (
            tenants.map((tenant) => <TenantCard key={tenant.tenant_id} tenant={tenant} callback={_initialLoad} />)
          ) : (
            <p>No tenants retrieved for this tenant file ({router.query.tenantFileId})</p>
          )}
        </div>
      </div>

      <hr />

      <div>
        <form>
          <div className="grid grid-cols-6 gap-4">
            <div>
              <label htmlFor="insert_guarantor_tenant_id">tenant_id</label>
              {/* <input
                type="text"
                value={guarantorForm.tenant_id}
                onChange={(e) => setGuarantorForm((curr) => ({ ...curr, tenant_id: e.target.value }))}
              /> */}
              <select
                id="insert_guarantor_tenant_id"
                className="w-full h-10 rounded border border-[#FFF3] bg-[#0000]"
                value={guarantorForm.tenant_id}
                onChange={(e) => setGuarantorForm((curr) => ({ ...curr, tenant_id: e.target.value }))}
              >
                <option className="text-black" value="">
                  Select an option
                </option>
                {tenants.map((tenant) => (
                  <option key={`guarantor_tenant_select_${tenant.tenant_id}`} className="text-black" value={tenant.tenant_id}>
                    {tenant.firstname} {tenant.lastname}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="insert_guarantor_firstname">firstname</label>
              <input
                type="text"
                value={guarantorForm.firstname}
                onChange={(e) => setGuarantorForm((curr) => ({ ...curr, firstname: e.target.value }))}
              />
            </div>
            <div>
              <label htmlFor="insert_guarantor_lastname">lastname</label>
              <input
                type="text"
                value={guarantorForm.lastname}
                onChange={(e) => setGuarantorForm((curr) => ({ ...curr, lastname: e.target.value }))}
              />
            </div>
            <div>
              <label htmlFor="insert_guarantor_email">email</label>
              <input
                type="text"
                value={guarantorForm.email}
                onChange={(e) => setGuarantorForm((curr) => ({ ...curr, email: e.target.value }))}
              />
            </div>
            <div>
              <label htmlFor="insert_guarantor_date_of_birth">date_of_birth</label>
              <input
                type="date"
                value={guarantorForm.date_of_birth}
                onChange={(e) => setGuarantorForm((curr) => ({ ...curr, date_of_birth: e.target.value }))}
              />
            </div>
            <div>
              <label htmlFor="insert_guarantor_phone_number">phone_number</label>
              <input
                type="text"
                value={guarantorForm.phone_number}
                onChange={(e) => setGuarantorForm((curr) => ({ ...curr, phone_number: e.target.value }))}
              />
            </div>
            <div>
              <label htmlFor="insert_guarantor_guarantor_situation">guarantor_situation</label>
              <select
                id="insert_guarantor_guarantor_situation"
                className="w-full h-10 rounded border border-[#FFF3] bg-[#0000]"
                value={guarantorForm.guarantor_situation}
                onChange={(e) => setGuarantorForm((curr) => ({ ...curr, guarantor_situation: e.target.value }))}
              >
                <option className="text-black" value="">
                  Select an option
                </option>
                <option className="text-black" value={TenantSituations.OWNER}>
                  {TenantSituations.OWNER}
                </option>
                <option className="text-black" value={TenantSituations.RENT_FREE}>
                  {TenantSituations.RENT_FREE}
                </option>
                <option className="text-black" value={TenantSituations.TENANT}>
                  {TenantSituations.TENANT}
                </option>
              </select>
            </div>
            <div>
              <label htmlFor="insert_guarantor_professional_situation">professional_situation</label>
              <select
                id="insert_tenant_situation"
                className="w-full h-10 rounded border border-[#FFF3] bg-[#0000]"
                value={guarantorForm.professional_situation}
                onChange={(e) => setGuarantorForm((curr) => ({ ...curr, professional_situation: e.target.value }))}
              >
                <option className="text-black" value="">
                  Select an option
                </option>
                <option className="text-black" value={ProfessionalSituations.CDI}>
                  {ProfessionalSituations.CDI}
                </option>
                <option className="text-black" value={ProfessionalSituations.INDEPENDANT}>
                  {ProfessionalSituations.INDEPENDANT}
                </option>
                <option className="text-black" value={ProfessionalSituations.INTERNSHIP}>
                  {ProfessionalSituations.INTERNSHIP}
                </option>
              </select>
            </div>
            <div>
              <label htmlFor="insert_guarantor_salary">salary</label>
              <input
                type="number"
                value={guarantorForm.salary}
                onChange={(e) => setGuarantorForm((curr) => ({ ...curr, salary: Number(e.target.value) }))}
              />
            </div>
            <div>
              <label htmlFor="insert_guarantor_nationality">nationality</label>
              <input
                type="text"
                value={guarantorForm.nationality}
                onChange={(e) => setGuarantorForm((curr) => ({ ...curr, nationality: e.target.value }))}
              />
            </div>
            <div>
              <label htmlFor="insert_guarantor_type">type</label>
              <select
                id="insert_guarantor_type"
                className="w-full h-10 rounded border border-[#FFF3] bg-[#0000]"
                value={guarantorForm.type}
                onChange={(e) => setGuarantorForm((curr) => ({ ...curr, type: e.target.value }))}
              >
                <option className="text-black" value="">
                  Select an option
                </option>
                <option className="text-black" value={GuarantorTypes.PERSON}>
                  {GuarantorTypes.PERSON}
                </option>
                <option className="text-black" value={GuarantorTypes.SOCIETY}>
                  {GuarantorTypes.SOCIETY}
                </option>
                <option className="text-black" value={GuarantorTypes.VISA}>
                  {GuarantorTypes.VISA}
                </option>
                <option className="text-black" value={GuarantorTypes.GUARANTME}>
                  {GuarantorTypes.GUARANTME}
                </option>
              </select>
            </div>
            <div>
              <label htmlFor="insert_guarantor_contract_ref">contract_ref</label>
              <input
                type="text"
                value={guarantorForm.contract_ref}
                onChange={(e) => setGuarantorForm((curr) => ({ ...curr, contract_ref: e.target.value }))}
              />
            </div>
            <div>
              <label htmlFor="insert_guarantor_rcs_number">rcs_number</label>
              <input
                type="text"
                value={guarantorForm.rcs_number}
                onChange={(e) => setGuarantorForm((curr) => ({ ...curr, rcs_number: e.target.value }))}
              />
            </div>
            <div>
              <label htmlFor="insert_guarantor_additional_informations">additional_informations</label>
              <input
                type="text"
                value={guarantorForm.additional_informations}
                onChange={(e) => setGuarantorForm((curr) => ({ ...curr, additional_informations: e.target.value }))}
              />
            </div>
          </div>

          <footer>
            <button className="" type="button" onClick={addNewGuarantor}>
              Add Guarantor
            </button>
          </footer>
        </form>
      </div>

      <div className="flex flex-col p-4">
        <h2>Guarantors list for this tenant file :</h2>

        <div className="grid grid-cols-4">
          {guarantors?.length > 0 ? (
            guarantors.map((guarantor) => (
              <GuarantorCard key={guarantor.guarantor_id} guarantor={guarantor} callback={_initialLoad} tenants={tenants} />
            ))
          ) : (
            <p>No guarantors retrieved for this tenant file ({router.query.tenantFileId})</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default TenantFileDetails;

type TenantCardProps = {
  children?: React.ReactNode;
  tenant: Tenants["Row"];
  callback?: () => any;
};

export function TenantCard({ tenant, callback }: TenantCardProps) {
  const [currentTenantForm, setCurrentTenantForm] = useState<Tenants["Row"]>({
    ...tenant,
  });

  async function updateCurrentTenant() {
    await updateTenant({ tenantFileId: tenant.tenant_file_id, tenant: currentTenantForm });
    callback?.();
  }

  async function deleteTenant() {
    await deleteTenantById({ tenantId: tenant.tenant_id });
    callback?.();
  }

  function resetTenantForm() {
    setCurrentTenantForm({ ...tenant });
  }

  return (
    <div className="flex flex-col p-4">
      <input
        type="text"
        value={currentTenantForm.firstname}
        onChange={(e) => setCurrentTenantForm((curr) => ({ ...curr, firstname: e.target.value }))}
      />
      <input
        type="text"
        value={currentTenantForm.lastname}
        onChange={(e) => setCurrentTenantForm((curr) => ({ ...curr, lastname: e.target.value }))}
      />
      <input
        type="text"
        value={currentTenantForm.email}
        onChange={(e) => setCurrentTenantForm((curr) => ({ ...curr, email: e.target.value }))}
      />
      <input
        type="text"
        value={currentTenantForm.phone_number}
        onChange={(e) => setCurrentTenantForm((curr) => ({ ...curr, phone_number: e.target.value }))}
      />
      <input
        type="date"
        value={currentTenantForm.date_of_birth}
        onChange={(e) => setCurrentTenantForm((curr) => ({ ...curr, date_of_birth: e.target.value }))}
      />
      <input
        type="text"
        value={currentTenantForm.place_of_birth}
        onChange={(e) => setCurrentTenantForm((curr) => ({ ...curr, place_of_birth: e.target.value }))}
      />

      <footer className="flex">
        <button onClick={deleteTenant}>Delete tenant ({tenant.tenant_id.slice(0, 8)})</button>
        <button onClick={resetTenantForm}>Reset</button>
        <button onClick={updateCurrentTenant}>Update</button>
      </footer>
    </div>
  );
}

type GuarantorCardProps = {
  children?: React.ReactNode;
  guarantor: Guarantors["Row"] & { tenants: Tenants["Row"] };
  tenants?: Tenants["Row"][];
  callback?: () => any;
};

export function GuarantorCard({ guarantor, tenants, callback }: GuarantorCardProps) {
  const [currentGuarantorForm, setCurrentGuarantorForm] = useState<Guarantors["Row"]>({
    ...guarantor,
  });

  async function updateCurrentGuarantor() {
    if ("tenants" in currentGuarantorForm) {
      delete currentGuarantorForm.tenants;
    }

    await updateGuarantor({ guarantor: currentGuarantorForm });
    callback?.();
  }

  async function deleteGuarantor() {
    await deleteGuarantorById({ guarantorId: guarantor.guarantor_id });
    callback?.();
  }

  function resetGuarantorForm() {
    setCurrentGuarantorForm({ ...guarantor });
  }

  return (
    <div className="flex flex-col p-4">
      <div>
        <label htmlFor="insert_guarantor_tenant_id">
          tenant of{" "}
          <span className="text-white">
            {guarantor.tenants?.firstname} {guarantor.tenants?.lastname}
          </span>
        </label>
        {tenants && (
          <select
            id="insert_guarantor_tenant_id"
            className="w-full h-10 rounded border border-[#FFF3] bg-[#0000]"
            value={currentGuarantorForm.tenant_id}
            onChange={(e) => setCurrentGuarantorForm((curr) => ({ ...curr, tenant_id: e.target.value }))}
          >
            <option className="text-black" value="">
              Select an option
            </option>
            {tenants.map((tenant) => (
              <option key={`guarantor_tenant_select_${tenant.tenant_id}`} className="text-black" value={tenant.tenant_id}>
                {tenant.firstname} {tenant.lastname}
              </option>
            ))}
          </select>
        )}
      </div>

      <input
        type="text"
        value={currentGuarantorForm.firstname}
        onChange={(e) => setCurrentGuarantorForm((curr) => ({ ...curr, firstname: e.target.value }))}
      />
      <input
        type="text"
        value={currentGuarantorForm.lastname}
        onChange={(e) => setCurrentGuarantorForm((curr) => ({ ...curr, lastname: e.target.value }))}
      />
      <input
        type="text"
        value={currentGuarantorForm.email}
        onChange={(e) => setCurrentGuarantorForm((curr) => ({ ...curr, email: e.target.value }))}
      />
      <input
        type="text"
        value={currentGuarantorForm.phone_number}
        onChange={(e) => setCurrentGuarantorForm((curr) => ({ ...curr, phone_number: e.target.value }))}
      />
      <input
        type="date"
        value={currentGuarantorForm.date_of_birth}
        onChange={(e) => setCurrentGuarantorForm((curr) => ({ ...curr, date_of_birth: e.target.value }))}
      />

      <footer className="flex">
        <button onClick={deleteGuarantor}>Delete guarantor ({guarantor.guarantor_id?.slice(0, 8)})</button>
        <button onClick={resetGuarantorForm}>Reset</button>
        <button onClick={updateCurrentGuarantor}>Update</button>
      </footer>
    </div>
  );
}
