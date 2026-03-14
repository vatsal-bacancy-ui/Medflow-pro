import { Shield } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useData } from "../../context/DataContext";
import { priorAuthStatusColors } from "../../config/portal";

export function PriorAuthView() {
  const { priorAuthorizations, patients, insurancePlans, providers } = useData();
  const { currentUser } = useAuth();
  const provider = providers.find((p) => p.userId === currentUser?.id);
  const myPAs = priorAuthorizations.filter((pa) => pa.providerId === provider?.id);

  return (
    <>
      <h1 className="text-[26px] text-gray-900 mb-6" style={{ fontWeight: 700 }}>
        Prior Authorizations
      </h1>

      {/* Status counts */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {(["submitted", "pending_review", "approved", "denied"] as const).map((s) => (
          <div key={s} className="bg-white rounded-2xl p-5 text-center">
            <p className="text-[28px] text-gray-900" style={{ fontWeight: 600 }}>
              {myPAs.filter((pa) => pa.status === s).length}
            </p>
            <p className="text-[12px] text-gray-500 capitalize">{s.replace("_", " ")}</p>
          </div>
        ))}
      </div>

      {/* List */}
      <div className="flex flex-col gap-3">
        {myPAs.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center">
            <Shield className="w-12 h-12 text-gray-200 mx-auto mb-3" />
            <p className="text-[14px] text-gray-400" style={{ fontWeight: 500 }}>
              No prior authorizations submitted.
            </p>
          </div>
        ) : (
          myPAs.map((pa) => {
            const patient = patients.find((p) => p.id === pa.patientId);
            const plan = insurancePlans.find((p) => p.id === pa.insurancePlanId);
            return (
              <div key={pa.id} className="bg-white rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[15px] text-gray-900" style={{ fontWeight: 600 }}>
                    {pa.medication}
                  </span>
                  <span
                    className={`text-[11px] px-2.5 py-0.5 rounded-full ${priorAuthStatusColors[pa.status]}`}
                    style={{ fontWeight: 500 }}
                  >
                    {pa.status.replace("_", " ")}
                  </span>
                </div>
                <p className="text-[12px] text-gray-500">
                  Patient: {patient?.name} · Plan: {plan?.name}
                </p>
                <p className="text-[11px] text-gray-400 mt-1">
                  Submitted: {pa.submittedAt}
                  {pa.reviewedAt ? ` · Reviewed: ${pa.reviewedAt}` : ""}
                </p>
                <div className="bg-gray-50 rounded-xl p-3 mt-3">
                  <p className="text-[12px] text-gray-600">{pa.reason}</p>
                  {pa.reviewNotes && (
                    <p className="text-[12px] text-emerald-600 mt-1">{pa.reviewNotes}</p>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </>
  );
}
