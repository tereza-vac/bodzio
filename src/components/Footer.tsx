import { collection } from '../content/collection'

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <p>{collection.footer.rights}</p>
        <p>{collection.footer.madeWith}</p>
        <p>{collection.footer.audience}</p>
      </div>
    </footer>
  )
}
