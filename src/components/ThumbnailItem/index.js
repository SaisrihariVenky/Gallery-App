import './index.css'

const Thumbnailitem = props => {
  const {eachItem, ActiveImage, isActive} = props
  const {thumbnailUrl, thumbnailAltText, id} = eachItem
  const clickItem = () => {
    ActiveImage(id)
  }
  const Imageglow = isActive ? '' : 'OnImage'

  return (
    <li className="thumnailitems">
      <button type="button" className={Imageglow} onClick={clickItem}>
        <img src={thumbnailUrl} alt={thumbnailAltText} />
      </button>
    </li>
  )
}

export default Thumbnailitem
