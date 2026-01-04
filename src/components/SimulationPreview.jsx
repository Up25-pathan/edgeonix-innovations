import React, { useEffect, useRef } from 'react';

const SimulationPreview = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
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

    // --- PARTICLE SYSTEM ---
    class Spark {
      constructor(centerX, centerY) {
        this.x = centerX;
        this.y = centerY;
        // Wide spray pattern for drilling
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.0; 
        const speed = Math.random() * 12 + 6; 
        
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;
        this.gravity = 0.6;
        this.friction = 0.94;
        this.life = 1.0;
        this.decay = Math.random() * 0.02 + 0.015;
        this.size = Math.random() * 2 + 1;
      }

      update() {
        this.vx *= this.friction;
        this.vy *= this.friction;
        this.vy += this.gravity;
        this.x += this.vx;
        this.y += this.vy;
        this.life -= this.decay;
      }

      draw(context) {
        // Heat Gradient logic
        let r=255, g=200, b=50;
        if (this.life > 0.7) { r=255; g=255; b=255; } // White
        else if (this.life > 0.4) { r=255; g=120; b=0; } // Orange
        else { r=200; g=50; b=50; } // Red

        context.beginPath();
        context.strokeStyle = `rgba(${r},${g},${b},${this.life})`;
        context.lineWidth = this.size;
        context.lineCap = 'round';
        // Draw motion trail
        context.moveTo(this.x - this.vx, this.y - this.vy);
        context.lineTo(this.x, this.y);
        context.stroke();
      }
    }

    const drawIndustrialDrill = (context, x, y) => {
      const width = 50;
      const height = y + 20; // Extend slightly past contact point
      const time = Date.now() / 15; // Speed of rotation

      // 1. METALLIC CYLINDER (The Shaft)
      // Left-to-right gradient to simulate 3D roundness
      const cylinderGrad = context.createLinearGradient(x - width/2, 0, x + width/2, 0);
      cylinderGrad.addColorStop(0, '#0f172a');   // Dark Edge
      cylinderGrad.addColorStop(0.2, '#334155'); // Shadow
      cylinderGrad.addColorStop(0.4, '#94a3b8'); // Highlight (Metal shine)
      cylinderGrad.addColorStop(0.6, '#cbd5e1'); // Bright Reflection
      cylinderGrad.addColorStop(0.8, '#334155'); // Shadow
      cylinderGrad.addColorStop(1, '#0f172a');   // Dark Edge

      context.fillStyle = cylinderGrad;
      context.fillRect(x - width/2, 0, width, height);

      // 2. ANIMATED FLUTES (The Spiral Grooves)
      // We draw diagonal bands that slide downwards to fake spinning
      context.save();
      context.beginPath();
      context.rect(x - width/2, 0, width, height);
      context.clip(); // Ensure flutes don't draw outside the drill

      const fluteSpacing = 60;
      const fluteHeight = 20;
      const offset = time % fluteSpacing; // Animated vertical shift

      for(let i = -fluteSpacing; i < height + fluteSpacing; i += fluteSpacing) {
        const yPos = i + offset;
        
        // Draw the dark groove
        context.beginPath();
        context.moveTo(x - width/2, yPos - 30); // Start high left
        context.lineTo(x + width/2, yPos);      // End low right (Diagonal)
        context.lineTo(x + width/2, yPos + fluteHeight);
        context.lineTo(x - width/2, yPos - 30 + fluteHeight);
        context.closePath();
        
        context.fillStyle = 'rgba(0, 0, 0, 0.5)'; // Dark groove shadow
        context.fill();
        
        // Add a highlight edge to the groove for realism
        context.strokeStyle = 'rgba(255, 255, 255, 0.1)';
        context.lineWidth = 1;
        context.stroke();
      }
      context.restore();

      // 3. CONTACT POINT (Heat Friction)
      // Where drill meets material
      const glow = context.createRadialGradient(x, y, 5, x, y, 60);
      glow.addColorStop(0, '#ffffff');       // White core
      glow.addColorStop(0.2, '#facc15');     // Yellow
      glow.addColorStop(0.4, '#f97316');     // Orange
      glow.addColorStop(0.7, 'rgba(220, 38, 38, 0.4)'); // Red outer
      glow.addColorStop(1, 'rgba(0, 0, 0, 0)');

      context.globalCompositeOperation = 'screen';
      context.fillStyle = glow;
      context.beginPath();
      context.ellipse(x, y, 70, 40, 0, 0, Math.PI * 2);
      context.fill();
      context.globalCompositeOperation = 'source-over';
    };

    const animate = () => {
      if (!ctx || !canvas) return;

      // Clear canvas (with slight fade for spark trails)
      ctx.fillStyle = 'rgba(26, 29, 36, 0.4)'; 
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const centerX = canvas.width / 2;
      const contactY = canvas.height - 40; // Contact point

      // 1. Draw the Drill
      drawIndustrialDrill(ctx, centerX, contactY);

      // 2. Spawn Sparks
      for(let i=0; i<6; i++) {
        particles.push(new Spark(centerX, contactY));
      }

      // 3. Update Particles
      for (let i = particles.length - 1; i >= 0; i--) {
        particles[i].update();
        particles[i].draw(ctx);
        if (particles[i].life <= 0) particles.splice(i, 1);
      }

      // 4. UI Overlay
      ctx.strokeStyle = 'rgba(99, 102, 241, 0.2)';
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 4]);
      ctx.beginPath();
      ctx.moveTo(0, contactY);
      ctx.lineTo(canvas.width, contactY);
      ctx.stroke();
      ctx.setLineDash([]);

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div className="w-full h-full relative overflow-hidden bg-[#1a1d24]">
      <canvas ref={canvasRef} className="block w-full h-full" />
      
      {/* HUD Stats */}
      <div className="absolute top-4 right-4 text-right font-mono text-[10px] z-10">
        <div className="text-indigo-400">RPM: 12,500</div>
        <div className="text-orange-500 font-bold animate-pulse">FRICTION: CRITICAL</div>
      </div>
    </div>
  );
};

export default SimulationPreview;