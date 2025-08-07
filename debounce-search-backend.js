let currentClock;

function searchBackend(){
    console.log("request sent to backend");
}

function debouncedSearchBackend(){
    clearInterval(currentClock);
    currentClock=setTimeout(searchBackend,30);
}

debouncedSearchBackend();
debouncedSearchBackend();
debouncedSearchBackend();
debouncedSearchBackend();
debouncedSearchBackend();
debouncedSearchBackend();
