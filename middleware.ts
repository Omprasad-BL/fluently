import { authMiddleware } from "@clerk/nextjs";
 
export default authMiddleware({
  publicRoutes: ["/", "/api/webhooks/stripe"],
});
 
export const config = {
  // Protects all routes, including api/trpc.
  // See https://clerk.com/docs/references/nextjs/auth-middleware
  // for more information about configuring your Middleware
  matcher: ["/((?!.+\\.[\\w]+$|_next).*)", "/", "/(api|trpc)(.*)"],
};



// TRYING NEW
// import { authMiddleware, clerkClient } from "@clerk/nextjs";
// import { NextResponse } from "next/server";

// export default authMiddleware({
//   publicRoutes: ["/", "/pricing", "/about", "/api/webhooks/stripe"],

//   async afterAuth(auth, req) {
//     const { userId, sessionClaims } = auth;

//     // Public pages
//     const publicPages = ["/", "/pricing", "/about"];
//     if (publicPages.includes(req.nextUrl.pathname)) {
//       if (userId) {
//         const role =
//           (sessionClaims as CustomJwtSessionClaims)?.metadata?.role ?? "user";
//         const url = new URL(role === "admin" ? "/admin" : "/course", req.url);

//         return NextResponse.redirect(url);
//       }
//       return NextResponse.next();
//     }

//     // Protect /admin
//     if (req.nextUrl.pathname.startsWith("/admin")) {
//       const role =
//       (sessionClaims as CustomJwtSessionClaims)?.metadata?.role ?? "user";
//       // const role =
//       //   (sessionClaims as any)?.publicMetadata?.role ||
//       //   (sessionClaims as any)?.metadata?.role ||
//       //   "user";

//          if (!role) {
//           return NextResponse.next();
//         }

//       if (role !== "admin") {
//         return NextResponse.redirect(new URL("/course", req.url));
//       }
//     }

//     return NextResponse.next();
//   },
// });

// export const config = {
//   matcher: ["/((?!.+\\.[\\w]+$|_next).*)", "/", "/(api|trpc)(.*)"],
// };





// 3RD ONE

// import { authMiddleware } from "@clerk/nextjs";
// import { NextResponse } from "next/server";

// export default authMiddleware({
//   publicRoutes: ["/", "/api/webhooks/stripe"],
//   afterAuth(auth, req) {
//     const { sessionClaims } = auth;
//     const role = (sessionClaims?.metadata as { role?: string })?.role;

//     const url = req.nextUrl.clone();

//     if (role === "admin") {
//       if (!url.pathname.startsWith("/admin")) {
//         url.pathname = "/admin";
//         return NextResponse.redirect(url);
//       }
//     } else {
//       if (!url.pathname.startsWith("/learn")) {
//         url.pathname = "/learn";
//         return NextResponse.redirect(url);
//       }
//     }

//     return NextResponse.next();
//   },
// });

// export const config = {
//   matcher: ["/((?!.+\\.[\\w]+$|_next).*)", "/", "/(api|trpc)(.*)"],
// };

