// Soft pill with a colored dot representing a content category.
export default function CategoryTag({ category }) {
  if (!category) return null
  return (
    <span className={`cat-tag cat-tag--${category}`}>
      <span className="cat-tag__dot" />
      {category}
    </span>
  )
}
