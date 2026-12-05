import { next } from '@vercel/edge';

export const config = {
  matcher: '/(.*)',
};

export default function middleware(request) {
  const basicAuth = request.headers.get('authorization');

  const usuarioCorreto = process.env.LUMINA_USER || 'lumina';
  const senhaCorreta = process.env.LUMINA_PASS || 'f1n0';

  if (basicAuth) {
    const authValue = basicAuth.split(' ')[1];
    const [user, pwd] = atob(authValue).split(':');

    if (user === usuarioCorreto && pwd === senhaCorreta) {
      return next();
    }
  }

  return new Response('Acesso restrito • Lumina AI', {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="Lumina AI Privada"',
    },
  });
}