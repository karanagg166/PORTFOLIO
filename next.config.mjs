const resumeUrl = process.env.NEXT_PUBLIC_RESUME_URL?.trim();

const securityHeaders = [
    { key: 'X-Content-Type-Options', value: 'nosniff' },
    { key: 'X-Frame-Options', value: 'DENY' },
    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
    { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()' },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        formats: ['image/avif', 'image/webp'],
        deviceSizes: [640, 750, 828, 1080, 1200, 1920],
        imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    },
    compress: true,
    poweredByHeader: false,
    reactStrictMode: true,
    compiler: {
        // Strip debug logging in production, but keep errors/warnings so API
        // route failures still show up in Vercel logs.
        removeConsole: process.env.NODE_ENV === 'production' ? { exclude: ['error', 'warn'] } : false,
    },
    async headers() {
        return [{ source: '/:path*', headers: securityHeaders }];
    },
    async redirects() {
        // Old links to the self-hosted PDF now go to the current resume.
        if (!resumeUrl) return [];
        return [
            { source: '/resume', destination: resumeUrl, permanent: false },
            { source: '/resume/:file*', destination: resumeUrl, permanent: false },
        ];
    },
};

export default nextConfig;
