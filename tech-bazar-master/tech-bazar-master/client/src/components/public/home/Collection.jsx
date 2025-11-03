import React from 'react'

const Collection = () => {

    const collections = [
        {
            name: 'Desk and Office',
            description: 'Work from home accessories',
            imageSrc: 'https://images.unsplash.com/photo-1565925250506-2562533338b2?q=80&w=1931&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            imageAlt: 'Desk with leather desk pad, walnut desk organizer, wireless keyboard and mouse, and porcelain mug.',
            href: '#',
        },
        {
            name: 'Self-Improvement',
            description: 'Journals and note-taking',
            imageSrc: 'https://images.unsplash.com/photo-1646771032500-27b440b2d947?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            imageAlt: 'Wood table with porcelain mug, leather journal, brass pen, leather key ring, and a houseplant.',
            href: '#',
        },
        {
            name: 'Travel',
            description: 'Daily commute essentials',
            imageSrc: 'https://plus.unsplash.com/premium_photo-1680985551009-05107cd2752c?q=80&w=1932&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            imageAlt: 'Collection of four insulated travel bottles on wooden shelf.',
            href: '#',
        },
    ]
    return <>
        <section aria-labelledby="collections-heading" className="bg-gray-100">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-2xl py-16 sm:py-24 lg:max-w-none lg:py-32">
                    <h2 id="collections-heading" className="text-2xl font-bold text-gray-900">
                        Collections
                    </h2>

                    <div className="mt-6 space-y-12 lg:grid lg:grid-cols-3 lg:space-y-0 lg:gap-x-6">
                        {collections.map((collection) => (
                            <div key={collection.name} className="group relative">
                                <img
                                    alt={collection.imageAlt}
                                    src={collection.imageSrc}
                                    className="w-full rounded-lg bg-white object-cover group-hover:opacity-75 max-sm:h-80 sm:aspect-2/1 lg:aspect-square"
                                />
                                <h3 className="mt-6 text-sm text-gray-500">
                                    <a href={collection.href}>
                                        <span className="absolute inset-0" />
                                        {collection.name}
                                    </a>
                                </h3>
                                <p className="text-base font-semibold text-gray-900">{collection.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    </>
}

export default Collection