export default function TestEnvPage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Environment Variables Test</h1>
      
      <div className="space-y-2">
        <p><strong>Convex URL:</strong> {process.env.NEXT_PUBLIC_CONVEX_URL || "NOT LOADED"}</p>
        <p><strong>Clerk Key:</strong> {process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY || "NOT LOADED"}</p>
        <p><strong>App URL:</strong> {process.env.NEXT_PUBLIC_APP_URL || "NOT LOADED"}</p>
      </div>

      <div className="mt-4 p-4 bg-yellow-100 rounded">
        <p className="text-sm">
          Note: Only NEXT_PUBLIC_* variables show in the browser. 
          Server-only variables (like CLERK_SECRET_KEY) won't appear here for security.
        </p>
      </div>
    </div>
  );
}