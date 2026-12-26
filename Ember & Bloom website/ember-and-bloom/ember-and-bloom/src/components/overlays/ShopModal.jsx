import { useState } from 'react'
import { useUI } from '../../context/UIContext.jsx'
import { products, roastLevels } from '../../data/products.js'
import Field from '../ui/Field.jsx'
import FilterTabs from '../ui/FilterTabs.jsx'
import Overlay from '../ui/Overlay.jsx'
import ProductCard from '../ui/ProductCard.jsx'

const sorts = {
  featured: () => 0,
  low: (a, b) => a.price - b.price,
  high: (a, b) => b.price - a.price,
}

export default function ShopModal() {
  const { close } = useUI()
  const [roast, setRoast] = useState('All')
  const [sort, setSort] = useState('featured')
  const list = products.filter((p) => roast === 'All' || p.roast === roast).sort(sorts[sort])
  return (
    <Overlay wide title="Shop all coffee" subtitle="12oz bags, whole bean, posted within 48 hours of roasting" onClose={close}>
      <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <FilterTabs label="Roast level" options={roastLevels.map((r) => ({ id: r, label: r }))} value={roast} onChange={setRoast} />
        <Field as="select" className="sm:w-52" label="Sort by" hideLabel value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="featured">Featured first</option><option value="low">Price, low to high</option><option value="high">Price, high to low</option>
        </Field>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{list.map((p) => <ProductCard key={p.id} product={p} />)}</div>
    </Overlay>
  )
}
