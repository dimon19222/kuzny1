import { useEffect, useRef } from 'react';

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
}

export function SparkCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sparksRef = useRef<Spark[]>([]);
  const animationRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Initialize sparks
    const createSpark = (): Spark => ({
      x: Math.random() * canvas.width,
      y: canvas.height + Math.random() * 100,
      vx: (Math.random() - 0.5) * 2,
      vy: -Math.random() * 3 - 1,
      life: 1,
      maxLife: Math.random() * 2 + 2,
      size: Math.random() * 2 + 1,
    });

    // Create initial sparks
    for (let i = 0; i < 40; i++) {
      sparksRef.current.push(createSpark());
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update and draw sparks
      sparksRef.current = sparksRef.current.filter((spark) => {
        spark.x += spark.vx;
        spark.y += spark.vy;
        spark.vy += 0.02; // gravity
        spark.life -= 0.015;

        if (spark.life <= 0) {
          return false;
        }

        const alpha = spark.life;
        const gradient = ctx.createRadialGradient(
          spark.x, spark.y, 0,
          spark.x, spark.y, spark.size * 2
        );
        gradient.addColorStop(0, `rgba(255, 107, 53, ${alpha})`);
        gradient.addColorStop(0.5, `rgba(201, 126, 58, ${alpha * 0.6})`);
        gradient.addColorStop(1, `rgba(255, 107, 53, 0)`);

        ctx.beginPath();
        ctx.arc(spark.x, spark.y, spark.size * 2, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        return true;
      });

      // Add new sparks
      if (sparksRef.current.length < 40 && Math.random() < 0.3) {
        sparksRef.current.push(createSpark());
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-10"
      style={{ opacity: 0.7 }}
    />
  );
}
