// app/components/Card.jsx
export default function Card() {
  // Original path with flags: Arc 1 (0,0), Arcs 2-5 (0,1)
  const clipPathOriginal = `path("M 10,20 L 60,20 A 10,10 0 0,0 70,10 A 10,10 0 0,1 80,0 L 140,0 L 150,10 L 150,180 A 10,10 0 0,1 140,190 L 140,200 L 10,200 A 10,10 0 0,1 0,190 L 0,30 A 10,10 0 0,1 10,20 Z")`;

  return (
    <div className="min-h-screen bg-gray-200 flex justify-center items-center">
      <div
        className="w-[150px] h-[200px] relative shadow-lg"
        style={{
          clipPath: clipPathOriginal,
          background: "rgba(0, 0, 0, 0.45)",
        }}
      >
      
      </div>
        <div className="p-4 text-center text-white bg-red-400 text-sm">Card Content</div>
    </div>
  );
}