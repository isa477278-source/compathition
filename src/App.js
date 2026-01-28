import Comment from "./components/Comment";

function App() {

  const user = {
    avatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWqoaXwXAbRo_FoV6MmxLLzHUdRYAkTPx4JQ&s',
    alt: 'cat',
    name: 'Hello Kitty',
    text: 'I hope you enjoy learning React',
    date: new Date()

  }
  return (
    <div className="App">
      <Comment userInfo={user}/>
    </div>
  );
}

export default App;
