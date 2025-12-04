export default function SecondsCounter({ seconds }) {
  // Aseguramos que siempre tenga 6 dígitos
  const formatted = String(seconds).padStart(6, "0");

  return (
    <div className="counter">
      {formatted.split("").map((digit, index) => (
        <div key={index} className="digit">
          {digit}
        </div>
      ))}
    </div>
  );
}