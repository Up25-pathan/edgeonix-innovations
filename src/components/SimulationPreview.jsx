import React, { useEffect, useRef } from 'react';

const SimulationPreview = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationId;
    let particles = [];
    
    const resize = () => {
      if (canvas && canvas.parentElement) {
        const parent = canvas.parentElement;
        canvas.width = parent.clientWidth;
        canvas.height = parent.clientHeight;
      }
    };
    window.addEventListener('resize', resize);
    resize();

    // --- 1. REALISTIC CHIP SYSTEM (The "Sparks") ---
    class Chip {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        
        // Ejection Physics: Metal chips fly OUT and UP from flutes, not random
        // Angle: mostly sideways (-20 to -60 degrees and -120 to -160 degrees)
        const side = Math.random() > 0.5 ? 1 : -1; 
        const angle = -Math.PI / 2 + (side * (Math.random() * 0.5 + 0.5)); 
        
        const speed = Math.random() * 12 + 8; // Fast initial burst
        
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;
        this.gravity = 0.9; // Metal is heavy -> falls fast
        this.friction = 0.95; // Air resistance
        this.life = 1.0;
        this.decay = Math.random() * 0.05 + 0.03; // Short life
        this.width = Math.random() * 2 + 1;
      }

      update() {
        this.vx *= this.friction;
        this.vy *= this.friction;
        this.vy += this.gravity; // Gravity pulls it down hard
        this.x += this.vx;
        this.y += this.vy;
        this.life -= this.decay;
      }

      draw(context) {
        if (this.life <= 0) return;

        // Color: Hot White -> Gold -> Orange (No red lingering)
        let color;
        if (this.life > 0.7) color = `rgba(255, 255, 255, ${this.life})`; 
        else if (this.life > 0.4) color = `rgba(255, 200, 50, ${this.life})`;
        else color = `rgba(255, 140, 0, ${this.life})`;

        context.beginPath();
        context.strokeStyle = color;
        context.lineWidth = this.width;
        context.lineCap = 'butt'; // Sharp ends, like cut wire
        
        // Draw as a "streak" based on velocity (Motion Blur)
        context.moveTo(this.x - this.vx, this.y - this.vy);
        context.lineTo(this.x, this.y);
        context.stroke();
      }
    }

    // --- 2. ENVIRONMENT DRAWING ---
    const drawEnvironment = (context, w, h) => {
      const centerX = w / 2;
      const tableHeight = 60;
      const workpieceHeight = 100;
      const workpieceWidth = 240;
      
      const tableY = h - tableHeight;
      const workpieceY = tableY - workpieceHeight;

      // A. The Base Table (Dark Industrial Steel)
      const tableGrad = context.createLinearGradient(0, tableY, 0, h);
      tableGrad.addColorStop(0, '#1e293b');
      tableGrad.addColorStop(0.2, '#334155');
      tableGrad.addColorStop(1, '#0f172a');
      
      context.fillStyle = tableGrad;
      context.fillRect(0, tableY, w, tableHeight);
      
      // Table T-Slots (Details)
      context.fillStyle = '#0f172a';
      for(let i=0; i<w; i+=80) {
        context.fillRect(i, tableY + 5, 10, tableHeight - 10);
      }

      // B. The Workpiece (Raw Aluminum/Steel Block)
      // Front Face
      const blockGrad = context.createLinearGradient(centerX - 120, 0, centerX + 120, 0);
      blockGrad.addColorStop(0, '#64748b'); // Shadow side
      blockGrad.addColorStop(0.2, '#94a3b8');
      blockGrad.addColorStop(0.5, '#cbd5e1'); // Highlight
      blockGrad.addColorStop(0.8, '#94a3b8');
      blockGrad.addColorStop(1, '#64748b');

      context.fillStyle = blockGrad;
      context.fillRect(centerX - workpieceWidth/2, workpieceY, workpieceWidth, workpieceHeight);

      // Top Face (Perspective) - Thinner strip to show depth
      context.beginPath();
      context.moveTo(centerX - workpieceWidth/2, workpieceY);
      context.lineTo(centerX + workpieceWidth/2, workpieceY);
      context.lineTo(centerX + workpieceWidth/2 + 20, workpieceY - 20); // Skew right
      context.lineTo(centerX - workpieceWidth/2 + 20, workpieceY - 20); // Skew right
      context.closePath();
      context.fillStyle = '#e2e8f0'; // Lighter top
      context.fill();

      // Shadow under workpiece
      context.fillStyle = 'rgba(0,0,0,0.5)';
      context.fillRect(centerX - workpieceWidth/2 + 10, tableY, workpieceWidth, 5);

      return workpieceY; // Return contact height
    };

    // --- 3. DRILL DRAWING ---
    const drawDrill = (context, x, tipY) => {
      const width = 40;
      const shankHeight = 400; 
      const tipHeight = 15;
      const startY = tipY - shankHeight;
      const time = Date.now() / 8; // RPM

      context.save();
      
      // Geometry Path
      context.beginPath();
      context.moveTo(x - width/2, startY);
      context.lineTo(x + width/2, startY);
      context.lineTo(x + width/2, tipY - tipHeight); 
      context.lineTo(x, tipY); // Tip
      context.lineTo(x - width/2, tipY - tipHeight);
      context.closePath();
      context.clip();

      // Chrome Texture
      const metalGrad = context.createLinearGradient(x - width/2, 0, x + width/2, 0);
      metalGrad.addColorStop(0, '#111');
      metalGrad.addColorStop(0.2, '#fff'); // Shinier chrome
      metalGrad.addColorStop(0.5, '#444');
      metalGrad.addColorStop(0.8, '#fff');
      metalGrad.addColorStop(1, '#111');
      context.fillStyle = metalGrad;
      context.fill();

      // Flutes
      const fluteSpacing = 40;
      const offset = time % fluteSpacing;
      
      for(let i = startY - fluteSpacing; i < tipY + fluteSpacing; i += fluteSpacing) {
        let yPos = i + offset;
        context.beginPath();
        context.moveTo(x - width/2, yPos - 30);
        context.lineTo(x + width/2, yPos);
        context.lineTo(x + width/2, yPos + 15);
        context.lineTo(x - width/2, yPos - 30 + 15);
        context.fillStyle = 'rgba(0,0,0,0.7)';
        context.fill();
      }

      context.restore();

      // Contact Point Hotspot (Subtle glow, not fire)
      context.globalCompositeOperation = 'lighter';
      const heat = context.createRadialGradient(x, tipY, 2, x, tipY, 20);
      heat.addColorStop(0, 'rgba(255, 200, 100, 0.8)');
      heat.addColorStop(1, 'rgba(255, 50, 0, 0)');
      context.fillStyle = heat;
      context.beginPath();
      context.arc(x, tipY, 20, 0, Math.PI*2);
      context.fill();
      context.globalCompositeOperation = 'source-over';
    };

    const animate = () => {
      if (!ctx || !canvas) return;

      // Clear Screen
      ctx.fillStyle = '#111'; 
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const centerX = canvas.width / 2;
      
      // 1. Draw Base & Workpiece -> Returns the top Y of the block
      const contactY = drawEnvironment(ctx, canvas.width, canvas.height);

      // 2. Draw Drill
      drawDrill(ctx, centerX, contactY + 2); // Drill slightly into material

      // 3. Spawn Chips (Sparks)
      // Only spawn if "cutting" (constant stream)
      for(let i=0; i<3; i++) {
         particles.push(new Chip(centerX, contactY));
      }

      // 4. Update Chips
      for (let i = particles.length - 1; i >= 0; i--) {
        particles[i].update();
        particles[i].draw(ctx);
        if (particles[i].life <= 0) particles.splice(i, 1);
      }

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div className="w-full h-full relative overflow-hidden bg-[#0f1115] rounded-xl border border-white/10 shadow-2xl">
      <canvas ref={canvasRef} className="block w-full h-full" />
      
      {/* HUD Overlay */}
      <div className="absolute top-4 right-4 text-right font-mono text-[10px] z-10 pointer-events-none select-none">
        <div className="text-indigo-400">LOAD: 82%</div>
        <div className="text-emerald-500">FEED: 1200 mm/min</div>
        <div className="text-slate-500 mt-1">TOOL: Carbide Ø12mm</div>
      </div>
      
      {/* Cinematic Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.5)_100%)] pointer-events-none"></div>
    </div>
  );
};

export default SimulationPreview;