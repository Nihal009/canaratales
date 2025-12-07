export default function robots() {
    return {
        rules: {
            userAgent: '*',
            allow: '/',
            disallow: '/private/',
        },
        sitemap: 'https://canaratales.com/sitemap.xml', // Replace with actual domain
    };
}
