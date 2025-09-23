import css from "./App.module.css";
import NoteList from "../NoteList/NoteList";
import SearchBox from "../SearchBox/SearchBox";

function App() {
  return (
    <div className={css.app}>
      <header className={css.toolbar}>
        <SearchBox />
        {/* Пагінація */}
        <button className={css.button}>Create note +</button>
      </header>
      <NoteList />
    </div>
  );
}

export default App;
