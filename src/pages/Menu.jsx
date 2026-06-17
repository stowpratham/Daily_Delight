import React from 'react'
import MenuSection from '../components/menusection'
import { menu } from '../data/menu'

export default function Menu() {
    return (
        <main className="container mx-auto px-6 py-16">

            <div className="text-center mb-16">
                <p className="text-sm uppercase tracking-[0.3em] text-[#8c5b65]">
                    Daily Delight Menu
                </p>

                <h1 className="mt-4 text-5xl font-bold text-burgundy">
                    Crafted to Delight
                </h1>

                <p className="mt-4 text-[#6a4850] max-w-2xl mx-auto">
                    Explore our handcrafted collection of waffles, cheesecakes,
                    brownies, refreshing beverages, and indulgent desserts.
                </p>
            </div>

            <MenuSection
    title="Waffles"
    image="/images/menu/waffles/cover.jpg"
    image2="/images/menu/waffles/cover2.jpg"
    items={menu.waffles}
/>

            <MenuSection
                title="Cheesecakes"
                image="/images/menu/chessecakes/cover.webp"
                image2="/images/menu/chessecakes/cover2.webp"
                items={menu.cheesecakes}
                reverse
            />

            <MenuSection
                title="Cookieza"
                image="/images/menu/cookieza/cover.jpg"
                image2="/images/menu/cookieza/cover2.jpg"
                items={menu.cookieza}
                reverse
            />

            <MenuSection
                title="Brownies"
                image="/images/menu/brownies/cover.jpg"
                image2="/images/menu/brownies/cover2.jpg"   
                items={menu.brownies}
                reverse
            />

            <MenuSection
                title="Pancakes"
                image="/images/menu/pancakes/cover.webp"
                image2="/images/menu/pancakes/cover2.jpg"
                items={menu.pancakes}
                reverse                                     
            />

            <MenuSection
                title="Frappes"
                image="/images/menu/frappes/cover.jpg"
                image2="/images/menu/frappes/cover2.jpg"
                items={menu.frappes}
                reverse
            />

            <MenuSection
                title="Boba Chills"
                image="/images/menu/boba/cover.jpg"
                image2="/images/menu/boba/cover2.jpg"
                items={menu.bobaChills}
                reverse
            />

            <MenuSection
                title="Munch Bites"
                image="/images/menu/munchbites/cover.jpg"
                image2="/images/menu/munchbites/cover2.jpg"
                items={menu.munchBites}
                reverse
            />

            <MenuSection
                title="Cold Coco"
                image="/images/menu/coldcoco/cover.jpg"
                image2="/images/menu/coldcoco/cover2.jpg"
                items={menu.coldCoco}
                reverse
            />
        </main>
    )
}
