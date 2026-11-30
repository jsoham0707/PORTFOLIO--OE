import { useEffect, useRef } from 'react';

// Interactive 3D wireframe polyhedron + orbiting particle field rendered on Canvas.
// Responds smoothly to pointer movement with depth projection and violet/cyan lighting.
export default function HeroCanvas3D() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let animationId = 0;

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };

    // Build icosahedron vertices & edges for a crisp futuristic 3D centerpiece
    const phi = (1 + Math.sqrt(5)) / 2;
    const rawVertices = [
      [-1, phi, 0],
      [1, phi, 0],
      [-1, -phi, 0],
      [1, -phi, 0],
      [0, -1, phi],
      [0, 1, phi],
      [0, -1, -phi],
      [0, 1, -phi],
      [phi, 0, -1],
      [phi, 0, 1],
      [-phi, 0, -1],
      [-phi, 0, 1],
    ].map(([x, y, z]) => {
      const len = Math.hypot(x, y, z);
      return { x: x / len, y: y / len, z: z / len };
    });

    const edges = [];
    for (let i = 0; i < rawVertices.length; i++) {
      for (let j = i + 1; j < rawVertices.length; j++) {
        const dist = Math.hypot(
          rawVertices[i].x - rawVertices[j].x,
          rawVertices[i].y - rawVertices[j].y,
          rawVertices[i].z - rawVertices[j].z
        );
        if (dist < 1.15) {
          edges.push([i, j]);
        }
      }
    }

    // Orbiting ambient nodes in 3D space
    const particles = Array.from({ length: 42 }, (_, idx) => {
      const theta = (idx / 42) * Math.PI * 2;
      const y = ((idx % 9) - 4) * 0.28;
      const radius = 1.45 + (idx % 4) * 0.32;
      return {
        x: Math.cos(theta) * radius,
        y,
        z: Math.sin(theta) * radius,
        size: 1.3 + (idx % 3) * 0.7,
        isCyan: idx % 2 === 0,
      };
    });

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      width = rect ? rect.width : window.innerWidth;
      height = rect ? rect.height : 560;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handlePointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
      pointer.targetX = Math.max(-1, Math.min(1, nx));
      pointer.targetY = Math.max(-1, Math.min(1, ny));
    };

    const rotatePoint = (p, rx, ry) => {
      // Rotate around Y
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const x1 = p.x * cosY - p.z * sinY;
      const z1 = p.x * sinY + p.z * cosY;

      // Rotate around X
      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const y2 = p.y * cosX - z1 * sinX;
      const z2 = p.y * sinX + z1 * cosX;

      return { x: x1, y: y2, z: z2 };
    };

    let angleY = 0.4;
    let angleX = 0.25;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      pointer.x += (pointer.targetX - pointer.x) * 0.05;
      pointer.y += (pointer.targetY - pointer.y) * 0.05;

      if (!prefersReducedMotion) {
        angleY += 0.0042;
        angleX += 0.0018;
      }

      const rx = angleX + pointer.y * 0.55;
      const ry = angleY + pointer.x * 0.65;

      const centerX = width * 0.5;
      const centerY = height * 0.5;
      const scale = Math.min(width, height) * 0.34;
      const cameraDist = 3.6;

      // Draw subtle outer orbital ring
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(ry * 0.15);
      ctx.strokeStyle = 'rgba(139, 92, 246, 0.16)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(0, 0, scale * 1.48, scale * 0.56, 0.35, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(34, 211, 238, 0.14)';
      ctx.beginPath();
      ctx.ellipse(0, 0, scale * 1.68, scale * 0.68, -0.45, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Project polyhedron vertices
      const projected = rawVertices.map((v) => {
        const r = rotatePoint(v, rx, ry);
        const perspective = cameraDist / (cameraDist - r.z);
        return {
          sx: centerX + r.x * scale * perspective,
          sy: centerY + r.y * scale * perspective,
          z: r.z,
          perspective,
        };
      });

      // Draw edges sorted back-to-front
      const sortedEdges = edges
        .map(([a, b]) => ({
          a,
          b,
          depth: (projected[a].z + projected[b].z) * 0.5,
        }))
        .sort((e1, e2) => e1.depth - e2.depth);

      for (const { a, b, depth } of sortedEdges) {
        const pa = projected[a];
        const pb = projected[b];
        const alpha = Math.max(0.14, Math.min(0.85, (depth + 1.2) * 0.42));

        const grad = ctx.createLinearGradient(pa.sx, pa.sy, pb.sx, pb.sy);
        grad.addColorStop(0, `rgba(139, 92, 246, ${alpha})`);
        grad.addColorStop(1, `rgba(34, 211, 238, ${alpha})`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = depth > 0 ? 1.8 : 1.05;
        ctx.beginPath();
        ctx.moveTo(pa.sx, pa.sy);
        ctx.lineTo(pb.sx, pb.sy);
        ctx.stroke();
      }

      // Inner smaller core icosahedron for layered 3D depth
      const innerProjected = rawVertices.map((v) => {
        const r = rotatePoint(v, -rx * 1.3, -ry * 1.3);
        const perspective = cameraDist / (cameraDist - r.z * 0.52);
        return {
          sx: centerX + r.x * scale * 0.48 * perspective,
          sy: centerY + r.y * scale * 0.48 * perspective,
          z: r.z,
        };
      });

      for (const [a, b] of edges) {
        ctx.strokeStyle = 'rgba(34, 211, 238, 0.24)';
        ctx.lineWidth = 0.85;
        ctx.beginPath();
        ctx.moveTo(innerProjected[a].sx, innerProjected[a].sy);
        ctx.lineTo(innerProjected[b].sx, innerProjected[b].sy);
        ctx.stroke();
      }

      // Draw vertices with glow
      for (const p of projected) {
        const radius = Math.max(2, 3.6 * p.perspective * 0.75);
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, radius, 0, Math.PI * 2);
        ctx.fillStyle = p.z > 0 ? '#22d3ee' : '#a78bfa';
        ctx.fill();
      }

      // Draw orbiting 3D particles
      for (const pt of particles) {
        const r = rotatePoint(pt, rx * 0.6, ry * 0.75);
        const perspective = cameraDist / (cameraDist - r.z * 0.55);
        const sx = centerX + r.x * scale * perspective;
        const sy = centerY + r.y * scale * perspective;
        const alpha = Math.max(0.15, Math.min(0.75, (r.z + 1.8) * 0.25));

        ctx.beginPath();
        ctx.arc(sx, sy, pt.size * perspective * 0.8, 0, Math.PI * 2);
        ctx.fillStyle = pt.isCyan
          ? `rgba(34, 211, 238, ${alpha})`
          : `rgba(167, 139, 250, ${alpha})`;
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animationId = requestAnimationFrame(render);
      }
    };

    resize();
    render();

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="h-full w-full"
      aria-label="Interactive 3D geometric developer visualization"
    />
  );
}
