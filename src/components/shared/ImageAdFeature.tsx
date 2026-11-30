import { Link } from 'react-router-dom'

import a from '../../assets/images/feture-1.png'
import b from '../../assets/images/feture-2.png'
import c from '../../assets/images/feture-3.png'
import d from '../../assets/images/feture-4.png'

const Imageadfeture = () => {
    const features = [
        { image: a, category: 'womens-jewellery', alt: 'Jewelry' },
        { image: b, category: 'mobile-accessories', alt: 'Power bank' },
        { image: c, category: 'skin-care', alt: 'Beauty products' },
        { image: d, category: 'womens-shoes', alt: 'Women shoes and bags' },
    ]

    return (
        <div className="grid grid-cols-2 gap-2 md:grid-cols-2 md:p-20">
            {features.map((item, index) => (
                <Link
                    key={index}
                    to={`/products/search?category=${item.category}`}
                    className="block overflow-hidden rounded-lg"
                >
                    <img
                        src={item.image}
                        alt={item.alt}
                        className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                </Link>
            ))}
        </div>
    )
}

export default Imageadfeture