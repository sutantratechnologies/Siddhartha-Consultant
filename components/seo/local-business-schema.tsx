
import { SITE_INFO, SERVICES } from '@/lib/site-data';

export default function LocalBusinessSchema() {
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',

        name: SITE_INFO.name,
        url: 'https://www.siddharthaconsultant.com',
        telephone: SITE_INFO.phone,
        email: SITE_INFO.email,
        description:
            'Architecture, construction, structural engineering, interior design and project consultancy services in Butwal, Lumbini, Nepal.',

        address: {
            '@type': 'PostalAddress',
            streetAddress: 'Haat Bazaar Line, Butwal-05',
            addressLocality: 'Butwal',
            addressRegion: 'Lumbini Province',
            addressCountry: 'NP',
        },

        areaServed: [
            {
                '@type': 'City',
                name: 'Butwal',
            },
            {
                '@type': 'AdministrativeArea',
                name: 'Lumbini Province',
            },
            {
                '@type': 'Country',
                name: 'Nepal',
            },
        ],

        hasMap: SITE_INFO.mapsHref,

        hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Architecture and Construction Services',
            itemListElement: SERVICES.map((service) => ({
                '@type': 'OfferCatalog',
                name: service.title,
                itemListElement: {
                    '@type': 'Offer',
                    itemOffered: {
                        '@type': 'Service',
                        name: service.title,
                        description: service.description,
                        provider: {
                            '@type': 'LocalBusiness',
                            name: SITE_INFO.name,
                        },
                    },
                },
            })),
        },
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
            }}
        />
    );
}
