'use client'

import { useIntersectionObserver } from '@reactuses/core'
import { useRef, useState } from 'react'
import { toast } from 'sonner'

import { ProductBuyDialog } from '@/components/ProductBuyDialog'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useCartStore } from '@/providers/cart-store-provider'
import { useProductStore } from '@/providers/product-store-provider'
import { isOfferOutOfStock } from '@/stores/product-store'
import { PropertyType } from '@/types'

import styles from './AddToCart.module.css'
import { SelectOption } from './SelectOption'
import { SpriteIcon } from '@/components/SpriteIcon'
import { AddToCartDialog } from '@/components/AddToCartDialog'
import Link from 'next/link'

export function AddToCart() {
  const addToCart = useCartStore((state) => state.addToCart)
  const productStore = useProductStore((state) => state)

  const wrapperRef = useRef<HTMLDivElement | null>(null)
  const [showFloatMenu, setShowFloatMenu] = useState(false)
  useIntersectionObserver(wrapperRef, ([e]) => {
    setShowFloatMenu(e.boundingClientRect.bottom < 0)
  })

  const addHandler = () => {
    if (isOfferOutOfStock(productStore.offer)) {
      return
    }
    addToCart({
      id: productStore.product.id,
      options: productStore.selected
    })
  }

  const price = productStore.displayPrice(productStore.offer)
  const oldPrice = productStore.displayOldPrice(productStore.offer)
  const outOfStock = isOfferOutOfStock(productStore.offer)

  return (
    <div ref={wrapperRef} itemProp="offers" itemScope itemType="https://schema.org/Offer">
      <meta itemProp="priceCurrency" content="RUB" />
      {productStore.offer ? (
        <>
          <meta itemProp="price" content={productStore.offer.price.toFixed(2)} />
          <link
            itemProp="availability"
            href={outOfStock ? 'https://schema.org/OutOfStock' : 'https://schema.org/InStock'}
          />
        </>
      ) : (
        <>
          <meta itemProp="price" content={`0.00`} />
          <link itemProp="availability" href="https://schema.org/PreOrder" />
        </>
      )}
      <link
        itemProp="url"
        href={`${process.env.NEXT_PUBLIC_CLIENT_URL}product/${productStore.product.alias}`}
      />

      <div className={styles.prices}>
        {productStore.product.priceDecrease && (
          <div className={styles.discount}>-{productStore.product.priceDecrease}%</div>
        )}
        {oldPrice && <div className={styles.oldPrice}>{oldPrice}</div>}
        <div className={styles.realPrice}>{price}</div>
      </div>

      {productStore.selectable.length > 0 && (
        <div className={cn(styles.options, 'mt-12')}>
          {productStore.selectable.map(({ property, options }) => (
            <SelectOption
              key={property.id}
              caption={property.caption}
              type={property.type}
              values={options}
              onSelect={(value) => productStore.selectOption(property.key, value)}
              selected={productStore.selected[property.key]}
            />
          ))}
        </div>
      )}

      {outOfStock && <div className={styles.outOfStock}>Нет в наличии</div>}

      {/*
      Если все параметры выбраны, то показать неактивную кнопку "Выберите параметры".
      Если найден оффер, то показать активную кнопку "В корзину".
      Если оффер не найден, то показать кнопку "Заказать".
      */}

      <div className={cn('flex items-center gap-2 max-md:gap-4', outOfStock ? 'mt-3' : 'mt-12')}>
        {!productStore.isAllOptionsSelected(productStore.selected) ? (
          <Button className="flex-grow px-4" size="lg" disabled key="available">
            <SpriteIcon name="cart" size={20} />
            Выберите параметры
          </Button>
        ) : productStore.offer && !outOfStock ? (
          <Button className="flex-grow px-4" size="lg" onClick={addHandler} key="available">
            <SpriteIcon name="cart" size={20} />В корзину
          </Button>
        ) : (
          <ProductBuyDialog title="Заказать от 1 дня">
            <Button className="flex-grow px-4" size="lg" key="not-available">
              <SpriteIcon name="one-click" size={22} />
              Заказать
            </Button>
          </ProductBuyDialog>
        )}
        <ProductBuyDialog title="Заказать в 1 клик">
          <Button variant="outline" size="lg" className="flex-grow px-4 max-w-40 max-lg:text-sm">
            <span className="w-min whitespace-normal leading-none">
              Купить <span className="text-nowrap">в 1 клик</span>
            </span>
            <SpriteIcon name="one-click" size={22} />
          </Button>
        </ProductBuyDialog>
      </div>

      <div
        className={cn('flex items-center gap-4 pt-2 px-4 pb-1 md:hidden', styles.floatMenu, {
          [styles.floatMenuVisible]: showFloatMenu
        })}
        data-float-menu={showFloatMenu}
      >
        <div className="flex flex-col flex-grow">
          {outOfStock ? (
            <ProductBuyDialog title="Заказать от 1 дня">
              <Button className="flex-grow h-9 text-sm" size="lg">
                <SpriteIcon name="one-click" size={22} />
                Заказать
              </Button>
            </ProductBuyDialog>
          ) : (
            <AddToCartDialog
              requestButton={
                <Button className="flex-grow h-9 text-sm" size="lg">
                  <SpriteIcon name="one-click" size={22} />
                  Заказать
                </Button>
              }
            >
              <Button className="flex-grow h-9 text-sm" size="lg">
                <SpriteIcon name="cart" size={20} />В корзину
              </Button>
            </AddToCartDialog>
          )}
          <div className="text-xs text-center mt-0.5">В наличии на складе</div>
        </div>
        <div className="flex flex-col flex-grow">
          <ProductBuyDialog title="Заказать в 1 клик">
            <Button variant="outline" size="lg" className="flex-grow px-4 h-9 text-sm">
              <span className="w-min whitespace-normal leading-none">
                Купить <span className="text-nowrap">в 1 клик</span>
              </span>
              <SpriteIcon name="one-click" size={22} />
            </Button>
          </ProductBuyDialog>
          <div className="text-xs text-primary underline text-center mt-0.5">
            <Link href="/info/delivery-and-payment" target="_blank">
              Доставка
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
