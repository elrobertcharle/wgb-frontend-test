import { NextAuthOptions } from "next-auth";
import IdentityServer4Provider from "next-auth/providers/identity-server4";

export const authOptions: NextAuthOptions = {
  providers: [
    IdentityServer4Provider({
      id: "duende",
      name: "Duende IdentityServer",
      clientId: process.env.DUENDE_CLIENT_ID!,
      clientSecret: process.env.DUENDE_CLIENT_SECRET!,
      issuer: process.env.DUENDE_ISSUER!,
      authorization: { params: { scope: process.env.DUENDE_SCOPE } },
      checks: ["pkce", "state"],
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  callbacks: {
    async jwt({ token, account }) {
      if (account) {
        token.access_token = account.access_token;
        token.id_token = account.id_token;
      }
      return token;
    },
    async session({ session, token }) {
      session.accessToken = token.access_token;
      session.idToken = token.id_token;
      return session;
    },
  },
  session: {
    strategy: "jwt",
  },
};
