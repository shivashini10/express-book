import BookForm from "./components/BookForm";
import BookList from "./components/BookList";

function App() {
  return (
    <div className="container mt-5">
      <h3 className="text-center mb-4">📚 Book Management App</h3>
      <BookForm />
      <BookList />
    </div>
  );
}

export default App;
