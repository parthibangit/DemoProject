function clearConsole(): void {

    const startTime = performance.now();

    for(let i=0; i<100000; i++) {
        console.log(i)
        console.clear()
    }
    
    const endTime = performance.now();
    console.log('Total run time in seconds: ', endTime - startTime)

    const totalRunTime = endTime - startTime;
    console.log('Total run time: ', formatDuration(totalRunTime));
}

clearConsole();

function formatDuration(totalRT: number): string {
  // 1. Get whole seconds (10456.45 / 1000 = 10.45645 -> 10)
  const seconds: number = Math.floor(totalRT / 1000);

  // 2. Get remaining milliseconds (10456.45 % 1000 = 456.45)
  const remainingMs: number = totalRT % 1000;

  // Format the milliseconds (e.g., rounding or taking the first two digits)
  const formattedMs: number = Math.floor(remainingMs / 10); // Gives 45 from 456.45

  return `${seconds} seconds and ${formattedMs} milliseconds`;
}