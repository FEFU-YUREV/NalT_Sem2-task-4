const Items = (props) => {
  return (
    <li>
      <span onClick={() => props.onToggle(props.author)}>
        {props.author}
      </span>

      {props.isOpen ?
        <ul>
          {props.books.map((book) =>
            <li key={book}>{book}</li>
          )}
        </ul>
        :
        null
      }
    </li>
  )
}

export default Items
