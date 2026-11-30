import { ProductBuyDialog } from '@/components/ProductBuyDialog'
import { SpriteIcon } from '@/components/SpriteIcon'
import { useProductStore } from '@/providers/product-store-provider'
import { isProductOutOfStock } from '@/stores/product-store'

import { AddToCartDialog } from '../AddToCartDialog'
import styles from './AddToCart.module.css'

const iconClass =
  'w-6 h-6 mr-2 -ml-1 max-3xl:w-5 max-3xl:h-5 max-3xl:mr-1 max-3xl:-ml-1 max-xl:w-4 max-xl:h-4 max-md:w-3 max-md:h-3 max-md:mr-0.5 max-md:-ml-0.5'

export function AddToCart() {
  const product = useProductStore((state) => state.product)
  const outOfStock = isProductOutOfStock(product)

  if (outOfStock) {
    return (
      <ProductBuyDialog title="Заказать от 1 дня">
        <button className={styles['action']}>
          <SpriteIcon name="one-click" className={iconClass} />
          <span className="text-nowrap">Заказать</span>
        </button>
      </ProductBuyDialog>
    )
  }

  return (
    <AddToCartDialog
      requestButton={
        <button className={styles['action']}>
          <SpriteIcon name="one-click" className={iconClass} />
          <span className="text-nowrap">Заказать</span>
        </button>
      }
    >
      <button className={styles['action']}>
        <SpriteIcon name="cart" className={iconClass} />
        <span className="text-nowrap">В корзину</span>
      </button>
    </AddToCartDialog>
  )
}
