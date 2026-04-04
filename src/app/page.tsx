import { auth, signIn, signOut } from "@/auth";

export default async function Home() {
  const session = await auth();
  console.log(session);

  return (
    <main style={{ padding: "50px", textAlign: "center", fontFamily: "sans-serif" }}>
      <h1>🚀 FlowBoard</h1>
      <hr />
      
      {session ? (
        <div>
          <p>Welcome back, <strong>{session.user?.name}</strong>!</p>
          <p>Signed in as: {session.user?.email}</p>
          <form
            action={async () => {
              "use server";
              await signOut();
            }}
          >
            <button type="submit" style={{ padding: "10px 20px", cursor: "pointer" }}>
              Sign Out
            </button>
          </form>
        </div>
      ) : (
        <div>
          <p>You are not signed in.</p>
          <form
            action={async () => {
              "use server";
              await signIn("github");
            }}
          >
            <button type="submit" style={{ padding: "10px 20px", cursor: "pointer", backgroundColor: "#24292e", color: "white", border: "none", borderRadius: "5px" }}>
              Sign in with GitHub
            </button>
          </form>
        </div>
      )}
    </main>
  );
}
