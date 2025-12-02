// App.jsx
import {useState} from "react"
import {formatDistanceToNow} from "date-fns"
import {v4} from "uuid"
import "./App.css"

// -------------------------------------------------------
// CommentItem Component (converted to function inside App)
// -------------------------------------------------------
const CommentItem = ({commentDetails, toggleIsLiked, deleteComment}) => {
  const {id, name, comment, initialClassName, date, isLiked} = commentDetails

  const initial = name.slice(0, 1)

  const likeBtnClass = isLiked ? "button active" : "button"
  const likeImg = isLiked
    ? "https://assets.ccbp.in/frontend/react-js/comments-app/liked-img.png"
    : "https://assets.ccbp.in/frontend/react-js/comments-app/like-img.png"

  const postedTime = formatDistanceToNow(date)

  return (
    <li className="comment-item">
      <div className="comment-container">
        <div className={initialClassName}>
          <p className="initial">{initial}</p>
        </div>

        <div>
          <div className="username-time-container">
            <p className="username">{name}</p>
            <p className="time">{postedTime}</p>
          </div>

          <p className="comment">{comment}</p>
        </div>
      </div>

      <div className="buttons-container">
        <div className="like-container">
          <img src={likeImg} className="like-image" alt="like" />
          <button className={likeBtnClass} onClick={() => toggleIsLiked(id)}>
            Like
          </button>
        </div>

        <button
          className="button"
          data-testid="delete"
          onClick={() => deleteComment(id)}
        >
          <img
            src="https://assets.ccbp.in/frontend/react-js/comments-app/delete-img.png"
            className="delete"
            alt="delete"
          />
        </button>
      </div>

      <hr className="comment-line" />
    </li>
  )
}

// -------------------------------------------------------
// MAIN COMMENTS APP
// -------------------------------------------------------
const backgroundColors = [
  "amber",
  "blue",
  "orange",
  "emerald",
  "teal",
  "red",
  "light-blue",
]

const App = () => {
  const [nameInput, setNameInput] = useState("")
  const [commentInput, setCommentInput] = useState("")
  const [commentsList, setCommentsList] = useState([])

  // Add Comment
  const onAddComment = (event) => {
    event.preventDefault()

    const randomClass =
      backgroundColors[Math.floor(Math.random() * backgroundColors.length)]

    const newComment = {
      id: v4(),
      name: nameInput,
      comment: commentInput,
      date: new Date(),
      isLiked: false,
      initialClassName: `initial-container ${randomClass}`,
    }

    setCommentsList([...commentsList, newComment])
    setNameInput("")
    setCommentInput("")
  }

  // Like
  const toggleIsLiked = (id) => {
    setCommentsList(
      commentsList.map((each) =>
        each.id === id ? {...each, isLiked: !each.isLiked} : each
      )
    )
  }

  // Delete
  const deleteComment = (id) => {
    setCommentsList(commentsList.filter((each) => each.id !== id))
  }

  return (
    <div className="app-container">
      <div className="comments-container">
        <h1 className="app-heading">Comments</h1>

        <div className="comments-inputs">
          <form className="form" onSubmit={onAddComment}>
            <p className="form-description">Say something about 4.0 Technologies</p>

            <input
              type="text"
              className="name-input"
              placeholder="Your Name"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
            />

            <textarea
              rows="6"
              className="comment-input"
              placeholder="Your Comment"
              value={commentInput}
              onChange={(e) => setCommentInput(e.target.value)}
            />

            <button className="add-button" type="submit" disabled={nameInput.length == 0 || commentInput.length == 0}>
              Add Comment
            </button>
          </form>

          <img
            src="https://assets.ccbp.in/frontend/react-js/comments-app/comments-img.png"
            alt="comments"
            className="image"
          />
        </div>

        <hr className="line" />

        <p className="heading">
          <span className="comments-count">{commentsList.length}</span>
          Comments
        </p>

        <ul className="comments-list">
          {commentsList.map((eachComment) => (
            <CommentItem
              key={eachComment.id}
              commentDetails={eachComment}
              toggleIsLiked={toggleIsLiked}
              deleteComment={deleteComment}
            />
          ))}
        </ul>
      </div>
    </div>
  )
}

export default App
