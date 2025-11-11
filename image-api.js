// Image API for fetching images from Unsplash
const imageAPI = {
    // Unsplash API configuration
    accessKey: 'YOUR_UNSPLASH_ACCESS_KEY', // Replace with your actual Unsplash access key
    baseUrl: 'https://api.unsplash.com',

    // Check if API key is configured
    isConfigured() {
        return this.accessKey !== 'YOUR_UNSPLASH_ACCESS_KEY';
    },

    // Fallback images for when API fails
    fallbackImages: {
        hero: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&h=1080&fit=crop',
        electronics: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop',
        fashion: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=600&h=400&fit=crop',
        jewelry: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=600&h=400&fit=crop',
        home: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=400&fit=crop',
        team: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop',
        blog: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=250&fit=crop'
    },

    // Get hero image
    async getHeroImage() {
        if (!this.isConfigured()) {
            console.log('Unsplash API not configured, using fallback image');
            return {
                url: this.fallbackImages.hero,
                alt: 'Hero image'
            };
        }

        try {
            const response = await fetch(`${this.baseUrl}/photos/random?query=shopping&orientation=landscape&w=1920&h=1080&client_id=${this.accessKey}`);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            return {
                url: data.urls.regular,
                alt: data.alt_description || 'Hero image'
            };
        } catch (error) {
            console.error('Error fetching hero image:', error);
            // Return fallback image
            return {
                url: this.fallbackImages.hero,
                alt: 'Hero image'
            };
        }
    },

    // Get category image
    async getCategoryImage(query, width = 400, height = 300) {
        if (!this.isConfigured()) {
            console.log('Unsplash API not configured, using fallback image for category:', query);
            const fallbackKey = this.fallbackImages[query.toLowerCase()] ? query.toLowerCase() : 'electronics';
            return {
                url: this.fallbackImages[fallbackKey],
                alt: `${query} image`
            };
        }

        try {
            const response = await fetch(`${this.baseUrl}/photos/random?query=${query}&w=${width}&h=${height}&client_id=${this.accessKey}`);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            return {
                url: data.urls.regular,
                alt: data.alt_description || `${query} image`
            };
        } catch (error) {
            console.error(`Error fetching ${query} image:`, error);
            // Return fallback image based on query
            const fallbackKey = this.fallbackImages[query.toLowerCase()] ? query.toLowerCase() : 'electronics';
            return {
                url: this.fallbackImages[fallbackKey],
                alt: `${query} image`
            };
        }
    },

    // Get product image
    async getProductImage(query = 'product', width = 300, height = 300) {
        if (!this.isConfigured()) {
            console.log('Unsplash API not configured, using fallback image for product');
            return {
                url: this.fallbackImages.electronics,
                alt: 'Product image'
            };
        }

        try {
            const response = await fetch(`${this.baseUrl}/photos/random?query=${query}&w=${width}&h=${height}&client_id=${this.accessKey}`);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            return {
                url: data.urls.regular,
                alt: data.alt_description || 'Product image'
            };
        } catch (error) {
            console.error('Error fetching product image:', error);
            // Return fallback image
            return {
                url: this.fallbackImages.electronics,
                alt: 'Product image'
            };
        }
    }
};
