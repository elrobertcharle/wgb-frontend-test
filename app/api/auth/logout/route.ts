import { NextRequest, NextResponse } from 'next/server'
import { getToken } from 'next-auth/jwt'

export async function GET(req: NextRequest) {
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET })
  const idToken = token?.id_token

  const duendeLogoutUrl = new URL(`${process.env.DUENDE_ISSUER}/connect/endsession`)
  if (idToken) {
    duendeLogoutUrl.searchParams.set('id_token_hint', idToken)
  }
  duendeLogoutUrl.searchParams.set('post_logout_redirect_uri', process.env.NEXTAUTH_URL!)

  return NextResponse.redirect(duendeLogoutUrl.toString())
}
