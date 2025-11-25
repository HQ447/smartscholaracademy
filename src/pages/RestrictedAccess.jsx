
import { MessageCircle, Globe } from "lucide-react";

export default function RestrictedAccess() {
 return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-4">
      <div className="bg-white shadow-2xl rounded-3xl p-10 max-w-lg w-full border border-gray-100">
        <div className="flex justify-center mb-6">
          <div className="bg-red-50 p-4 rounded-full">
            <svg className="w-12 h-12 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-3 text-center">Access Restricted</h1>
        
        <p className="text-gray-600 mb-8 leading-relaxed text-center">
          Your account access has been restricted. Please reach out to the developer to request authorization and resolve this issue.
        </p>

        <div className="space-y-3 mb-6">
          <a
            href="https://wa.me/923411918094"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 bg-gradient-to-r from-green-600 to-green-500 text-white py-3.5 px-6 rounded-xl hover:from-green-700 hover:to-green-600 transition-all shadow-md hover:shadow-lg font-medium"
          >
            <MessageCircle size={22} strokeWidth={2.5} /> Contact on WhatsApp
          </a>

          <a
            href="https://hamadahmad.online"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3.5 px-6 rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all shadow-md hover:shadow-lg font-medium"
          >
            <Globe size={22} strokeWidth={2.5} /> Visit Developer Portfolio
          </a>
        </div>

        <div className="pt-6 border-t border-gray-200">
          <p className="text-sm text-gray-500 text-center">
            Need immediate assistance? Contact us through any of the channels above.
          </p>
        </div>
      </div>
    </div>
  );
}
