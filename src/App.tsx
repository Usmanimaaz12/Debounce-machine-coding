function App() {
  function handleDebounce(fn, delay = 3000) {
    let timerId: ReturnType<typeof setTimeout>;
    return function (...args: any[]) {
      clearTimeout(timerId);
      timerId = setTimeout(() => fn(...args), delay);
    };
  }

  function handlechange(e: React.ChangeEvent<HTMLInputElement>) {
    const val = e.target.value;
    console.log(val);
    console.log(document);
    const el = document.getElementById("inputVal");
    if (el) el.innerHTML = val;
    console.log(el);
  }

  const debouncedChange = handleDebounce(handlechange);

  return (
    <main className="flex flex-col items-center gap-8 py-16 max-w-[1280px] mx-auto">
      <h1 className="text-4xl font-bold">Debounce Input</h1>

      <div className="flex gap-2 font-semibold">
        <p>VALUE :-</p>
        <p className="text-red-500" id="inputVal"></p>
      </div>

      <input placeholder="Enter some text" onChange={debouncedChange} />
    </main>
  );
}

export default App;
