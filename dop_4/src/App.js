import List from './components/List.js'
import Table from './components/Table.js'
import './CSS/App.css'
import { buildings, dict } from './data.js'

function App() {
  return (
    <div className="App">
       <h3>Самые высокие здания и сооружения</h3>
       <Table data={ buildings } amountRows="15" isPagination={true}/>
       <List data={ dict }/>
    </div>
  );
}

export default App;