/** @type {import('next').NextConfig} */
const nextConfig = {
    experimental: {
        serverComponentsHmrCache: false
    },
    images: {
        remotePatterns:[
            {
                protocol:"https",
                hostname:"vzhiigstpplpzyplgoob.supabase.co"
            }
        ]
    },
    async headers(){
        return [
            {
                source:"/embed",
                headers:[
                    {
                        key:"Content-Security-Policy",
                        value:"frame-src 'self' https://velocitiq-waitlist.created.app "
                    }
                ]
            }
        ]
    }
};

export default nextConfig;
