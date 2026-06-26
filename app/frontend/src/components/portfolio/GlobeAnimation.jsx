import React, { useEffect, useRef } from 'react';

const GlobeAnimation = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        let animationFrameId;

        let W, H;
        let isMobile = false;
        const dpr = window.devicePixelRatio || 1;

        function resize() {
            const rect = canvas.parentElement.getBoundingClientRect();
            canvas.width = rect.width * dpr;
            canvas.height = rect.height * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            W = rect.width;
            H = rect.height;
            isMobile = W < 1024;
            computeR();
        }

        let R = 0;
        function computeR() {
            if (isMobile) {
                R = Math.max(W * 0.8, H * 0.35); // Keep it appropriately sized on mobile
            } else {
                R = Math.max(W * 0.45, H * 0.6);
            }
        }

        resize();
        window.addEventListener('resize', resize);

        let rotation = 0;

        function toXYZ(theta, phi) {
            return {
                x: Math.sin(theta) * Math.cos(phi),
                y: Math.sin(theta) * Math.sin(phi),
                z: Math.cos(theta)
            };
        }

        function latLongToThetaPhi(lat, lon) {
            const theta = (90 - lat) * Math.PI / 180;
            const phi = lon * Math.PI / 180;
            return { theta, phi };
        }

        // Continent outlines
        const CONTINENTS = [
            // Afrika
            [[37, 10], [33, 20], [32, 32], [22, 38], [15, 40], [12, 43], [10, 51], [2, 46], [-1, 42], [-7, 40],
            [-12, 40], [-17, 35], [-22, 35], [-25, 33], [-29, 31], [-34, 20], [-33, 18], [-29, 17], [-22, 14],
            [-17, 12], [-10, 13], [-4, 9], [1, 9], [4, 8], [5, 2], [5, -1], [6, 1], [6, 4], [8, 2], [10, 2],
            [12, -9], [15, -17], [17, -16], [21, -17], [26, -15], [28, -13], [31, -9], [33, -10], [35, -6],
            [36, 3], [37, 10]],
            // Eropa
            [[71, 28], [68, 33], [65, 22], [63, 30], [60, 30], [59, 18], [55, 21], [54, 20], [52, 21], [50, 19],
            [48, 17], [46, 14], [44, 15], [42, 18], [40, 20], [38, 23], [36, 23], [37, 27], [40, 27], [41, 29],
            [42, 35], [44, 38], [42, 41], [40, 44], [36, 36], [37, 23], [38, 15], [40, 9], [43, 7], [44, 8],
            [43, 3], [42, 3], [40, 0], [37, -1], [36, -6], [37, -9], [40, -9], [43, -9], [44, -1], [46, -1],
            [48, -4], [49, -1], [51, 2], [51, 4], [53, 5], [57, 5], [59, 5], [61, 5], [63, 8], [65, 12],
            [68, 15], [70, 20], [71, 28]],
            // Asia
            [[44, 38], [41, 46], [37, 49], [35, 46], [30, 48], [28, 51], [25, 55], [24, 60], [19, 58],
            [15, 52], [13, 43], [16, 42], [20, 40], [18, 43], [13, 45], [12, 51], [8, 49], [6, 80],
            [8, 77], [10, 76], [8, 93], [13, 93], [16, 95], [10, 98], [6, 100], [1, 104], [-6, 106],
            [-8, 113], [-2, 114], [1, 109], [6, 116], [10, 123], [14, 121], [18, 121], [22, 114],
            [25, 121], [24, 118], [28, 121], [31, 121], [35, 126], [38, 128], [40, 125], [42, 131],
            [43, 132], [45, 135], [48, 140], [52, 141], [55, 142], [58, 152], [60, 160], [64, 177],
            [66, 170], [68, 180], [70, 170], [73, 140], [75, 120], [77, 90], [76, 68], [73, 60],
            [68, 57], [65, 52], [60, 55], [55, 50], [50, 48], [47, 40], [44, 38]],
            // India
            [[24, 68], [23, 70], [20, 72], [15, 73], [10, 76], [8, 77], [10, 80], [13, 80], [16, 82],
            [19, 85], [22, 88], [24, 89], [26, 88], [27, 84], [28, 80], [29, 77], [28, 70], [24, 68]],
            // Amerika Utara
            [[71, -156], [68, -165], [64, -165], [60, -165], [58, -153], [55, -162], [52, -174], [55, -160],
            [49, -125], [45, -124], [40, -124], [36, -122], [32, -117], [28, -114], [23, -109], [20, -106],
            [18, -105], [16, -98], [16, -95], [18, -93], [21, -87], [20, -90], [19, -88], [21, -97],
            [25, -97], [26, -99], [29, -95], [29, -91], [30, -88], [30, -84], [29, -81], [25, -80],
            [27, -80], [32, -81], [35, -76], [37, -76], [39, -75], [41, -70], [42, -71], [44, -67],
            [45, -67], [47, -65], [47, -60], [49, -56], [51, -57], [53, -56], [55, -60], [58, -67],
            [60, -65], [62, -78], [64, -76], [66, -70], [68, -83], [70, -95], [69, -100], [70, -110],
            [69, -128], [70, -140], [71, -156]],
            // Amerika Selatan
            [[12, -72], [11, -74], [8, -77], [5, -77], [1, -79], [-1, -80], [-5, -81], [-9, -78],
            [-14, -76], [-18, -71], [-23, -70], [-27, -71], [-33, -72], [-38, -73], [-42, -73],
            [-45, -73], [-49, -74], [-52, -72], [-54, -68], [-52, -69], [-50, -69], [-44, -65],
            [-42, -65], [-38, -62], [-34, -58], [-30, -51], [-26, -49], [-23, -44], [-20, -40],
            [-16, -39], [-13, -39], [-9, -35], [-5, -36], [-1, -50], [2, -50], [5, -52], [8, -60],
            [10, -65], [11, -68], [12, -72]],
            // Australia
            [[-11, 131], [-12, 136], [-12, 142], [-15, 145], [-17, 146], [-20, 149], [-22, 150],
            [-25, 153], [-28, 153], [-31, 153], [-33, 151], [-35, 150], [-37, 150], [-38, 146],
            [-38, 141], [-36, 140], [-35, 136], [-33, 134], [-32, 127], [-31, 121], [-26, 114],
            [-22, 114], [-20, 114], [-18, 122], [-16, 122], [-14, 126], [-12, 128], [-11, 131]],
            // Antartika
            [[-65, -60], [-66, -20], [-67, 20], [-66, 60], [-65, 100], [-66, 140], [-65, 180],
            [-66, -140], [-65, -100], [-65, -60]]
        ];

        const continentPolys = CONTINENTS.map(poly =>
            poly.map(pt => latLongToThetaPhi(pt[0], pt[1]))
        );
        const continentLatLon = CONTINENTS;

        function pointInPoly(lat, lon, poly) {
            let inside = false;
            for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
                const [lat1, lon1] = poly[i];
                const [lat2, lon2] = poly[j];
                if (((lon1 <= lon && lon < lon2) || (lon2 <= lon && lon < lon1)) &&
                    (lat < (lat2 - lat1) * (lon - lon1) / (lon2 - lon1) + lat1)) {
                    inside = !inside;
                }
            }
            return inside;
        }

        function isPointOnLand(lat, lon) {
            for (let c = 0; c < continentLatLon.length; c++) {
                if (pointInPoly(lat, lon, continentLatLon[c])) return true;
            }
            return false;
        }

        function smoothstep(t) {
            t = Math.max(0, Math.min(1, t));
            return t * t * (3 - 2 * t);
        }

        function randomFrontFacingPoint() {
            let theta, phi, xyz, lat, lon, onLand;
            let tries = 0;
            do {
                const u = Math.random();
                const v = Math.random();
                theta = Math.acos(2 * v - 1);
                phi = 2 * Math.PI * u;
                xyz = toXYZ(theta, phi + rotation);
                tries++;
                if (xyz.z < 0.05) continue;
                lat = 90 - theta * 180 / Math.PI;
                lon = phi * 180 / Math.PI;
                if (lon > 180) lon -= 360;
                if (lon < -180) lon += 360;
                onLand = isPointOnLand(lat, lon);
                if (!onLand && Math.random() < 0.8) continue;
                break;
            } while (tries < 30);
            return { theta, phi };
        }

        const POOL_SIZE = 130;
        const particles = [];

        function spawnParticle(now) {
            let p, tries = 0;
            // Spreading: Try to avoid spawning too close to existing nodes
            do {
                p = randomFrontFacingPoint();
                const xyz = project(p.theta, p.phi);
                let tooClose = false;
                for (let i = 0; i < particles.length; i++) {
                    const other = project(particles[i].theta, particles[i].phi);
                    const d2 = sphDist2XYZ(xyz, other);
                    if (d2 < 0.05) { // Minimum separation threshold
                        tooClose = true;
                        break;
                    }
                }
                if (!tooClose) break;
                tries++;
            } while (tries < 15);

            return {
                theta: p.theta,
                phi: p.phi,
                birth: now,
                lifespan: 4500 + Math.random() * 4000,
                pulse: Math.random() * Math.PI * 2,
                pulseSpeed: 0.4 + Math.random() * 0.5,
                isHub: Math.random() < 0.1
            };
        }

        const nowInit = performance.now();
        for (let i = 0; i < POOL_SIZE; i++) {
            const pt = spawnParticle(nowInit);
            pt.birth = nowInit - Math.random() * pt.lifespan;
            particles.push(pt);
        }

        function project(theta, phi) {
            return toXYZ(theta, phi + rotation);
        }

        function sphDist2XYZ(pa, pb) {
            return (pa.x - pb.x) ** 2 + (pa.y - pb.y) ** 2 + (pa.z - pb.z) ** 2;
        }

        function lifePhase(pt, time) {
            const age = time - pt.birth;
            const prog = age / pt.lifespan;
            let a;
            if (prog < 0.3) a = smoothstep(prog / 0.3);
            else if (prog < 0.7) a = 1;
            else a = smoothstep(1 - (prog - 0.7) / 0.3);
            return { prog, alpha: a };
        }

        function drawEarth(time, cx, cy) {
            // Outer Halo — penyaring cahaya tipis di belakang globe (Soft matching)
            const haloGrad = ctx.createRadialGradient(cx, cy, R * 0.9, cx, cy, R * 1.15);
            haloGrad.addColorStop(0, 'rgba(153, 246, 228, 0.08)'); // Mint glow
            haloGrad.addColorStop(0.5, 'rgba(153, 246, 228, 0.03)');
            haloGrad.addColorStop(1, 'rgba(153, 246, 228, 0)');
            ctx.beginPath();
            ctx.arc(cx, cy, R * 1.15, 0, Math.PI * 2);
            ctx.fillStyle = haloGrad;
            ctx.fill();

            // Globe base sphere (Light theme matching)
            const sphereGrad = ctx.createRadialGradient(
                cx - R * 0.3, cy - R * 0.3, R * 0.05,
                cx, cy, R * 1.05
            );
            sphereGrad.addColorStop(0, 'rgba(226, 232, 240, 0.25)'); // Light gray-blue
            sphereGrad.addColorStop(0.6, 'rgba(203, 213, 225, 0.15)');
            sphereGrad.addColorStop(1, 'rgba(148, 163, 184, 0.1)');
            ctx.beginPath();
            ctx.arc(cx, cy, R, 0, Math.PI * 2);
            ctx.fillStyle = sphereGrad;
            ctx.fill();

            ctx.beginPath();
            ctx.arc(cx, cy, R, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(203, 213, 225, 0.2)';
            ctx.lineWidth = 1;
            ctx.stroke();

            // Clip logic (Snippet structure)
            ctx.save();
            ctx.beginPath();
            ctx.arc(cx, cy, R, 0, Math.PI * 2);
            ctx.clip();

            for (let c = 0; c < continentPolys.length; c++) {
                const poly = continentPolys[c];
                const pts2d = [];
                let hasFront = false;
                let avgZFront = 0, frontCount = 0;

                for (let p = 0; p < poly.length; p++) {
                    const xyz = project(poly[p].theta, poly[p].phi);
                    if (xyz.z > 0.02) {
                        hasFront = true;
                        avgZFront += xyz.z;
                        frontCount++;
                    }
                    pts2d.push({ x: cx + xyz.x * R, y: cy - xyz.y * R, z: xyz.z });
                }

                if (!hasFront) continue;
                const backRatio = 1 - (frontCount / poly.length);
                if (backRatio > 0.4) continue;

                const avgZ = avgZFront / Math.max(frontCount, 1);
                const depthFactor = Math.max(0, (avgZ + 1) / 2);
                const fillOpacity = 0.05 + 0.16 * depthFactor;
                const lineOpacity = 0.18 + 0.35 * depthFactor;

                ctx.beginPath();
                ctx.moveTo(pts2d[0].x, pts2d[0].y);
                for (let p = 1; p < pts2d.length; p++) {
                    ctx.lineTo(pts2d[p].x, pts2d[p].y);
                }
                ctx.closePath();

                ctx.fillStyle = `rgba(153, 246, 228, ${fillOpacity.toFixed(3)})`; // Mint palette
                ctx.fill();
                ctx.strokeStyle = `rgba(45, 212, 191, ${lineOpacity.toFixed(3)})`;
                ctx.lineWidth = 0.8;
                ctx.stroke();
            }

            ctx.restore();
            return { cx, cy };
        }

        function draw(time) {
            const scrollY = window.scrollY || 0;
            const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
            const scrollPercent = Math.min(1, Math.max(0, scrollY / maxScroll));

            let cx, cy;
            if (isMobile) {
                cx = W * 0.9;
                cy = H * 0.4 - (H * 0.3 * scrollPercent);
            } else {
                cx = W * 0.85;
                cy = H * 1.1 - (H * 1.2 * scrollPercent);
            }

            ctx.clearRect(0, 0, W, H);

            // Background Atmospheric Glow (Subtle off-white matching)
            const grad = ctx.createRadialGradient(cx, cy, R * 0.1, cx, cy, R * 1.5);
            grad.addColorStop(0, 'rgba(241, 245, 249, 0.1)'); // Very faint blue-gray
            grad.addColorStop(1, 'rgba(247, 249, 249, 0)');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, W, H);

            drawEarth(time, cx, cy);

            // Respawn expired particles
            for (let i = 0; i < particles.length; i++) {
                const pt = particles[i];
                if (time - pt.birth > pt.lifespan) {
                    particles[i] = spawnParticle(time);
                    particles[i].birth = time;
                }
            }

            const visIdx = [];
            const proj = new Array(particles.length);
            for (let i = 0; i < particles.length; i++) {
                const xyz = project(particles[i].theta, particles[i].phi);
                proj[i] = xyz;
                if (xyz.z > 0.08) visIdx.push(i);
            }

            // Build links between visible, mature particles
            const links = [];
            for (let vi = 0; vi < visIdx.length; vi++) {
                const i = visIdx[vi];
                const lp1 = lifePhase(particles[i], time);
                if (lp1.prog < 0.25 || lp1.prog > 0.75) continue;

                const best = [];
                for (let vj = 0; vj < visIdx.length; vj++) {
                    const j = visIdx[vj];
                    if (i === j) continue;
                    const lp2 = lifePhase(particles[j], time);
                    if (lp2.prog < 0.25 || lp2.prog > 0.75) continue;
                    const d2 = sphDist2XYZ(proj[i], proj[j]);
                    if (d2 < 0.18) best.push({ j, d: d2 }); // Increased reach: was 0.08
                }
                best.sort((a, b) => a.d - b.d);
                const linkCount = 3 + Math.floor(Math.random() * 3); // Slightly fewer links but longer
                for (let k = 0; k < Math.min(linkCount, best.length); k++) {
                    if (i < best[k].j) links.push({ a: i, b: best[k].j });
                }
            }

            // Draw links
            for (let l = 0; l < links.length; l++) {
                const lk = links[l];
                const pa = proj[lk.a], pb = proj[lk.b];
                const lpa = lifePhase(particles[lk.a], time);
                const lpb = lifePhase(particles[lk.b], time);
                const alpha = Math.min(lpa.alpha, lpb.alpha);
                if (alpha <= 0.02) continue;

                const depthFactor = ((pa.z + pb.z) / 2 + 1) / 2;
                const depthOpacity = Math.pow(depthFactor, 1.8);
                const opacity = alpha * (0.08 + 0.5 * depthOpacity);
                const lineW = 0.4 + depthFactor * 1.0;

                const ax = cx + pa.x * R, ay = cy - pa.y * R;
                const bx = cx + pb.x * R, by = cy - pb.y * R;

                ctx.lineWidth = lineW;
                ctx.strokeStyle = `rgba(13, 148, 136, ${(opacity * 0.9).toFixed(3)})`; // Lighter teal links (60% of previous)
                ctx.beginPath();
                ctx.moveTo(ax, ay);
                ctx.lineTo(bx, by);
                ctx.stroke();

                if (opacity > 0.1) {
                    const packetT = (Math.sin(time * 0.0004 + l * 0.6) + 1) / 2;
                    const px = ax + (bx - ax) * packetT;
                    const py = ay + (by - ay) * packetT;
                    ctx.beginPath();
                    ctx.arc(px, py, 1.1 * depthFactor + 0.4, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(45, 212, 191, ${(opacity * 1.1).toFixed(3)})`; // Lighter teal packets
                    ctx.fill();
                }
            }

            // Draw particles
            for (let vi = 0; vi < visIdx.length; vi++) {
                const i = visIdx[vi];
                const p = proj[i];
                const pt = particles[i];
                const lp = lifePhase(pt, time);
                if (lp.alpha <= 0.02) continue;

                const sx = cx + p.x * R;
                const sy = cy - p.y * R;
                const depth = (p.z + 1) / 2;
                const depthScale = Math.pow(depth, 1.4);

                const pulse = 0.9 + 0.1 * Math.sin(time * 0.0008 * pt.pulseSpeed + pt.pulse);
                const baseSize = pt.isHub ? 2.2 : 1.0;
                const size = (0.3 + baseSize * depthScale) * pulse * lp.alpha;
                // Limb factor: node di tepi globe ikut menggelap, tidak ngambang terang sendiri
                const distFromCenter = Math.sqrt(p.x * p.x + p.y * p.y);
                const limbFactor = 1 - Math.pow(Math.min(1, distFromCenter), 3) * 0.5;
                const alphaParam = lp.alpha * (0.25 + 0.75 * depth) * limbFactor;

                if (pt.isHub && depth > 0.3) {
                    // Multi-layered glow for hubs
                    ctx.beginPath();
                    ctx.arc(sx, sy, size * 4, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(20, 184, 166, ${(alphaParam * 0.1).toFixed(3)})`;
                    ctx.fill();

                    ctx.beginPath();
                    ctx.arc(sx, sy, size * 2.2, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(45, 212, 191, ${(alphaParam * 0.2).toFixed(3)})`;
                    ctx.fill();
                }

                ctx.beginPath();
                ctx.arc(sx, sy, Math.max(size, 0.3), 0, Math.PI * 2);
                ctx.fillStyle = `rgba(13, 148, 136, ${(alphaParam * 0.7).toFixed(3)})`; // Softer teal dots
                ctx.fill();
            }

            rotation += 0.0009;
            animationFrameId = requestAnimationFrame(draw);
        }

        animationFrameId = requestAnimationFrame(draw);

        return () => {
            window.removeEventListener('resize', resize);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full block"
            style={{ width: '100%', height: '100%' }}
        />
    );
};

export default GlobeAnimation;
