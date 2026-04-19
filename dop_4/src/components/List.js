import { useState } from "react"
import Items from './Items'

const List = (props) => {
	const entries = Object.entries(props.data);
	const [openAuthor, setOpenAuthor] = useState("")
	const toggleAuthor = (author) => {
		if (openAuthor === author) {
			setOpenAuthor("")
		} else {
			setOpenAuthor(author)
		}
	}


	return( 
		<>
			<h4>Список авторов</h4>
			<ol>
				{entries.map(([author, books]) =>
          <Items
            key={author}
            author={author}
            books={books}
            isOpen={openAuthor === author}
            onToggle={toggleAuthor}
          />
        )}
			</ol> 
		</>   
  )  
}
export default List;