// Serves app-ads.txt for AdMob and bidding partners
export const runtime = 'edge';
export async function GET() {
  return new Response("google.com, pub-8599686795938679, DIRECT, f08c47fec0942fa0\nsmartadserver.com, 4194-OB, RESELLER, 060d053dcf45cbf3\nsmartadserver.com, 4194, RESELLER, 060d053dcf45cbf3\nsharethrough.com, 4194-OB, RESELLER, 060d053dcf45cbf3\nsharethrough.com, 4194, RESELLER, 060d053dcf45cbf3\nrubiconproject.com, 22884, DIRECT, 0bfd66d529a55807\n", {
    headers: { 'Content-Type': 'text/plain' },
  });
}
