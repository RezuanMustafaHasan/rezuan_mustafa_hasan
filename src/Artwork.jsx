import { MapPin } from 'lucide-react'

export function Portrait() {
  return (
    <figure className="portrait-panel">
      <div className="portrait-stage">
        <i className="register mark-a" aria-hidden="true" />
        <i className="register mark-b" aria-hidden="true" />
        <div className="orbit" aria-hidden="true">
          <i />
          <b />
        </div>
        <div className="portrait-ring">
          <img
            src="./assets/rezuan-hasan.jpg"
            alt="Rezuan Mustafa Hasan"
            width="960"
            height="960"
          />
        </div>
      </div>
      <figcaption>
        <span>
          <MapPin size={15} /> Khulna, Bangladesh
        </span>
        <span className="panel-bars" aria-hidden="true" />
      </figcaption>
    </figure>
  )
}

export function Artwork({ id }) {
  return (
    <div className="art">
      <img
        src={'./assets/thumbnails/' + id + '.webp'}
        alt=""
        width="800"
        height="380"
        loading="lazy"
      />
    </div>
  )
}
