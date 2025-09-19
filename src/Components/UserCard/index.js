import "@fortawesome/fontawesome-free/css/all.min.css";

const UserCard = (props) => {
    const {user, onDelete, onEdit, onLike} = props
    const {id, name, email, phone, website, username, liked } = user
  const avatarUrl = `https://avatars.dicebear.com/v2/avataaars/${username}.svg?options[mood][]=happy`;

  const onClickDelete = () => {
    onDelete(id)
  }

  const onClickLike = () => {
    onLike(id)
  }

  const onClickEdit = () => {
    onEdit(user)
  }

  return (
    <div className="card shadow-sm h-100">
      <img
        src={avatarUrl}
        alt={name}
        className="card-img-top p-3"
        style={{ height: "180px", objectFit: "contain" }}
      />
      <div className="card-body text-center rounded-2">
        <h5 className="card-title fw-bold text-dark">{name}</h5>
        <p className="card-text mb-1">
          <i className="fa-solid fa-envelope text-primary me-2"></i>
          {email}
        </p>
        <p className="card-text mb-1">
          <i className="fa-solid fa-phone text-success me-2"></i>
          {phone}
        </p>
        <p className="card-text">
          <i className="fa-solid fa-globe text-info me-2"></i>
          {website}
        </p>
      </div>
      <div className="card-footer d-flex justify-content-around">
        
        <button className="btn btn-link p-0" onClick={onClickLike}>
          <i
            className={`fa-${liked ? "solid" : "regular"} fa-heart`}
            style={{
              color: user.liked ? "red" : "transparent",
              WebkitTextStroke: liked ? "0" : "1px red",
              fontSize: "1.4rem",
            }}
          ></i>
        </button>

        
        <button className="btn btn-link p-0 text-primary" onClick={onClickEdit}>
          <i className="fa-solid fa-pen"></i>
        </button>

        
        <button className="btn btn-link p-0 text-danger" onClick={onClickDelete}>
          <i className="fa-solid fa-trash"></i>
        </button>
      </div>
    </div>
  );
}

export default UserCard;