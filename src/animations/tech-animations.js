/**
 * Technology-specific animations
 * Creates animated visualizations for different technologies
 */

/**
 * Creates a Kafka pipeline animation with flowing data packets
 * @returns {HTMLElement} SVG element with Kafka pipeline animation
 */
export function createKafkaPipe() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 100 40');
  svg.setAttribute('class', 'kafka-pipe-animation');
  svg.setAttribute('width', '100');
  svg.setAttribute('height', '40');
  
  // Create the pipe (horizontal rectangle)
  const pipe = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  pipe.setAttribute('x', '0');
  pipe.setAttribute('y', '15');
  pipe.setAttribute('width', '100');
  pipe.setAttribute('height', '10');
  pipe.setAttribute('fill', 'none');
  pipe.setAttribute('stroke', 'currentColor');
  pipe.setAttribute('stroke-width', '2');
  pipe.setAttribute('rx', '2');
  
  // Create data packets (small rectangles that flow through the pipe)
  const packet1 = createDataPacket(0);
  const packet2 = createDataPacket(30);
  const packet3 = createDataPacket(60);
  
  svg.appendChild(pipe);
  svg.appendChild(packet1);
  svg.appendChild(packet2);
  svg.appendChild(packet3);
  
  return svg;
}

/**
 * Creates a data packet element for Kafka animation
 * @param {number} startX - Starting X position
 * @returns {SVGElement} Data packet element
 */
function createDataPacket(startX) {
  const packet = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  packet.setAttribute('x', startX);
  packet.setAttribute('y', '17');
  packet.setAttribute('width', '6');
  packet.setAttribute('height', '6');
  packet.setAttribute('fill', 'currentColor');
  packet.setAttribute('rx', '1');
  packet.setAttribute('class', 'kafka-packet');
  
  return packet;
}

/**
 * Creates a Redis cache animation with sparkle/lightning effect
 * @returns {HTMLElement} SVG element with Redis cache animation
 */
export function createRedisCache() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 100 40');
  svg.setAttribute('class', 'redis-cache-animation');
  svg.setAttribute('width', '100');
  svg.setAttribute('height', '40');
  
  // Create central lightning bolt
  const lightning = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  lightning.setAttribute('d', 'M50 5 L45 20 L52 20 L47 35 L55 18 L48 18 Z');
  lightning.setAttribute('fill', 'currentColor');
  lightning.setAttribute('class', 'redis-lightning');
  
  // Create sparkle elements (small stars)
  const sparkle1 = createSparkle(30, 10);
  const sparkle2 = createSparkle(70, 12);
  const sparkle3 = createSparkle(35, 30);
  const sparkle4 = createSparkle(65, 28);
  
  svg.appendChild(lightning);
  svg.appendChild(sparkle1);
  svg.appendChild(sparkle2);
  svg.appendChild(sparkle3);
  svg.appendChild(sparkle4);
  
  return svg;
}

/**
 * Creates a sparkle element for Redis animation
 * @param {number} x - X position
 * @param {number} y - Y position
 * @returns {SVGElement} Sparkle element
 */
function createSparkle(x, y) {
  const sparkle = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  // Create a 4-pointed star shape
  sparkle.setAttribute('d', `M${x} ${y-3} L${x+1} ${y-1} L${x+3} ${y} L${x+1} ${y+1} L${x} ${y+3} L${x-1} ${y+1} L${x-3} ${y} L${x-1} ${y-1} Z`);
  sparkle.setAttribute('fill', 'currentColor');
  sparkle.setAttribute('class', 'redis-sparkle');
  
  return sparkle;
}

/**
 * Creates a WebSockets pulse animation with bidirectional pulses
 * @returns {HTMLElement} SVG element with WebSockets pulse animation
 */
export function createWebSocketPulse() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 100 40');
  svg.setAttribute('class', 'websocket-pulse-animation');
  svg.setAttribute('width', '100');
  svg.setAttribute('height', '40');
  
  // Create connection line
  const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
  line.setAttribute('x1', '10');
  line.setAttribute('y1', '20');
  line.setAttribute('x2', '90');
  line.setAttribute('y2', '20');
  line.setAttribute('stroke', 'currentColor');
  line.setAttribute('stroke-width', '2');
  line.setAttribute('stroke-dasharray', '4 2');
  
  // Create left endpoint (client)
  const leftNode = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  leftNode.setAttribute('cx', '10');
  leftNode.setAttribute('cy', '20');
  leftNode.setAttribute('r', '4');
  leftNode.setAttribute('fill', 'currentColor');
  
  // Create right endpoint (server)
  const rightNode = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  rightNode.setAttribute('cx', '90');
  rightNode.setAttribute('cy', '20');
  rightNode.setAttribute('r', '4');
  rightNode.setAttribute('fill', 'currentColor');
  
  // Create bidirectional pulses
  const pulseRight = createPulse('right');
  const pulseLeft = createPulse('left');
  
  svg.appendChild(line);
  svg.appendChild(leftNode);
  svg.appendChild(rightNode);
  svg.appendChild(pulseRight);
  svg.appendChild(pulseLeft);
  
  return svg;
}

/**
 * Creates a pulse element for WebSocket animation
 * @param {string} direction - Direction of pulse ('left' or 'right')
 * @returns {SVGElement} Pulse element
 */
function createPulse(direction) {
  const pulse = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  pulse.setAttribute('cy', '20');
  pulse.setAttribute('r', '3');
  pulse.setAttribute('fill', 'currentColor');
  pulse.setAttribute('class', `websocket-pulse-${direction}`);
  
  // Set initial position based on direction
  if (direction === 'right') {
    pulse.setAttribute('cx', '10');
  } else {
    pulse.setAttribute('cx', '90');
  }
  
  return pulse;
}

/**
 * Creates a Docker container animation with stacking boxes
 * @returns {HTMLElement} SVG element with Docker container animation
 */
export function createDockerContainer() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 100 40');
  svg.setAttribute('class', 'docker-container-animation');
  svg.setAttribute('width', '100');
  svg.setAttribute('height', '40');
  
  // Create three container boxes that stack
  const container1 = createContainer(35, 28, 1);
  const container2 = createContainer(35, 20, 2);
  const container3 = createContainer(35, 12, 3);
  
  svg.appendChild(container1);
  svg.appendChild(container2);
  svg.appendChild(container3);
  
  return svg;
}

/**
 * Creates a container box element for Docker animation
 * @param {number} x - X position
 * @param {number} y - Y position
 * @param {number} index - Container index for animation delay
 * @returns {SVGElement} Container element
 */
function createContainer(x, y, index) {
  const container = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  container.setAttribute('x', x);
  container.setAttribute('y', y);
  container.setAttribute('width', '30');
  container.setAttribute('height', '8');
  container.setAttribute('fill', 'currentColor');
  container.setAttribute('stroke', 'currentColor');
  container.setAttribute('stroke-width', '1');
  container.setAttribute('rx', '1');
  container.setAttribute('class', `docker-container docker-container-${index}`);
  
  return container;
}

/**
 * Creates a Kubernetes pods animation with organizing boxes
 * @returns {HTMLElement} SVG element with Kubernetes pods animation
 */
export function createKubernetesPods() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 100 40');
  svg.setAttribute('class', 'kubernetes-pods-animation');
  svg.setAttribute('width', '100');
  svg.setAttribute('height', '40');
  
  // Create 6 pods that organize into a grid
  const pods = [];
  for (let i = 1; i <= 6; i++) {
    const pod = createPod(i);
    pods.push(pod);
    svg.appendChild(pod);
  }
  
  return svg;
}

/**
 * Creates a pod element for Kubernetes animation
 * @param {number} index - Pod index for animation delay and positioning
 * @returns {SVGElement} Pod element
 */
function createPod(index) {
  const pod = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  pod.setAttribute('x', '35');
  pod.setAttribute('y', '12');
  pod.setAttribute('width', '8');
  pod.setAttribute('height', '8');
  pod.setAttribute('fill', 'currentColor');
  pod.setAttribute('stroke', 'currentColor');
  pod.setAttribute('stroke-width', '1');
  pod.setAttribute('rx', '1');
  pod.setAttribute('class', `kubernetes-pod kubernetes-pod-${index}`);
  
  return pod;
}

/**
 * Creates a PostgreSQL/MySQL database animation with rows organizing into tables
 * @returns {HTMLElement} SVG element with database rows animation
 */
export function createDatabaseRows() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 100 40');
  svg.setAttribute('class', 'database-rows-animation');
  svg.setAttribute('width', '100');
  svg.setAttribute('height', '40');
  
  // Create table structure (header)
  const tableHeader = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  tableHeader.setAttribute('x', '20');
  tableHeader.setAttribute('y', '8');
  tableHeader.setAttribute('width', '60');
  tableHeader.setAttribute('height', '4');
  tableHeader.setAttribute('fill', 'currentColor');
  tableHeader.setAttribute('opacity', '0.3');
  tableHeader.setAttribute('rx', '1');
  
  // Create 4 rows that slide into the table
  const row1 = createDatabaseRow(14, 1);
  const row2 = createDatabaseRow(20, 2);
  const row3 = createDatabaseRow(26, 3);
  const row4 = createDatabaseRow(32, 4);
  
  svg.appendChild(tableHeader);
  svg.appendChild(row1);
  svg.appendChild(row2);
  svg.appendChild(row3);
  svg.appendChild(row4);
  
  return svg;
}

/**
 * Creates a database row element
 * @param {number} y - Y position
 * @param {number} index - Row index for animation delay
 * @returns {SVGElement} Row element
 */
function createDatabaseRow(y, index) {
  const row = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  row.setAttribute('x', '20');
  row.setAttribute('y', y);
  row.setAttribute('width', '60');
  row.setAttribute('height', '3');
  row.setAttribute('fill', 'currentColor');
  row.setAttribute('rx', '0.5');
  row.setAttribute('class', `database-row database-row-${index}`);
  
  return row;
}

/**
 * Creates a MongoDB animation with documents stacking
 * @returns {HTMLElement} SVG element with MongoDB document stacking animation
 */
export function createMongoDBStack() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 100 40');
  svg.setAttribute('class', 'mongodb-stack-animation');
  svg.setAttribute('width', '100');
  svg.setAttribute('height', '40');
  
  // Create 4 documents that stack on top of each other
  const doc1 = createMongoDocument(10, 1);
  const doc2 = createMongoDocument(14, 2);
  const doc3 = createMongoDocument(18, 3);
  const doc4 = createMongoDocument(22, 4);
  
  svg.appendChild(doc1);
  svg.appendChild(doc2);
  svg.appendChild(doc3);
  svg.appendChild(doc4);
  
  return svg;
}

/**
 * Creates a MongoDB document element
 * @param {number} y - Y position
 * @param {number} index - Document index for animation delay
 * @returns {SVGElement} Document element
 */
function createMongoDocument(y, index) {
  const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  g.setAttribute('class', `mongodb-document mongodb-document-${index}`);
  
  // Create document shape (rounded rectangle with folded corner)
  const doc = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  doc.setAttribute('d', `M30 ${y} L70 ${y} L70 ${y+8} L30 ${y+8} Z M70 ${y} L68 ${y} L70 ${y+2} Z`);
  doc.setAttribute('fill', 'currentColor');
  doc.setAttribute('stroke', 'currentColor');
  doc.setAttribute('stroke-width', '0.5');
  
  // Add some lines to represent document content
  const line1 = document.createElementNS('http://www.w3.org/2000/svg', 'line');
  line1.setAttribute('x1', '33');
  line1.setAttribute('y1', y + 3);
  line1.setAttribute('x2', '55');
  line1.setAttribute('y2', y + 3);
  line1.setAttribute('stroke', 'currentColor');
  line1.setAttribute('stroke-width', '0.5');
  line1.setAttribute('opacity', '0.3');
  
  const line2 = document.createElementNS('http://www.w3.org/2000/svg', 'line');
  line2.setAttribute('x1', '33');
  line2.setAttribute('y1', y + 5);
  line2.setAttribute('x2', '65');
  line2.setAttribute('y2', y + 5);
  line2.setAttribute('stroke', 'currentColor');
  line2.setAttribute('stroke-width', '0.5');
  line2.setAttribute('opacity', '0.3');
  
  g.appendChild(doc);
  g.appendChild(line1);
  g.appendChild(line2);
  
  return g;
}

/**
 * Map of technology names to their animation creation functions
 */
export const techAnimations = {
  'kafka': createKafkaPipe,
  'apache kafka': createKafkaPipe,
  'redis': createRedisCache,
  'websocket': createWebSocketPulse,
  'websockets': createWebSocketPulse,
  'docker': createDockerContainer,
  'kubernetes': createKubernetesPods,
  'k8s': createKubernetesPods,
  'postgresql': createDatabaseRows,
  'postgres': createDatabaseRows,
  'mysql': createDatabaseRows,
  'mongodb': createMongoDBStack,
  'mongo': createMongoDBStack,
  'aws': createAWSCloud,
  'amazon web services': createAWSCloud,
  'microservices': createMicroservicesNetwork,
  'microservice': createMicroservicesNetwork,
  'hls': createVideoBuffer,
  'dash': createVideoBuffer,
  'video streaming': createVideoBuffer,
  'streaming': createVideoBuffer,
  'angular': createAngularComponentTree,
  'jenkins': createCIPipeline,
  'ci/cd': createCIPipeline,
  'cicd': createCIPipeline,
  'ci-cd': createCIPipeline,
  'java': createJavaCup,
  'spring boot': createSpringLeaf,
  'spring': createSpringLeaf,
  'python': createPythonSnake,
  'django': createDjangoGear,
};

/**
 * Gets the animation function for a given technology
 * @param {string} techName - Name of the technology
 * @returns {Function|null} Animation creation function or null if not found
 */
export function getAnimationForTech(techName) {
  const normalizedName = techName.toLowerCase().trim();
  // Use hasOwnProperty to avoid accessing prototype properties like 'constructor' or '__proto__'
  if (Object.prototype.hasOwnProperty.call(techAnimations, normalizedName)) {
    return techAnimations[normalizedName];
  }
  return null;
}

/**
 * Applies animation to a technology element
 * @param {HTMLElement} element - Element to apply animation to
 * @param {string} techName - Name of the technology
 * @returns {boolean} True if animation was applied, false otherwise
 */
export function applyTechAnimation(element, techName) {
  const animationFn = getAnimationForTech(techName);
  
  if (!animationFn || typeof animationFn !== 'function') {
    return false;
  }
  
  const animationElement = animationFn();
  
  // Ensure the animation element is a valid DOM node before appending
  if (animationElement && animationElement instanceof Node) {
    element.appendChild(animationElement);
    return true;
  }
  
  return false;
}

/**
 * Creates an AWS cloud animation with floating effect
 * @returns {HTMLElement} SVG element with AWS cloud floating animation
 */
export function createAWSCloud() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 100 40');
  svg.setAttribute('class', 'aws-cloud-animation');
  svg.setAttribute('width', '100');
  svg.setAttribute('height', '40');
  
  // Create cloud shape using path
  const cloud = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  cloud.setAttribute('d', 'M25 20 Q25 15 30 15 Q30 10 35 10 Q40 10 40 15 Q45 15 45 20 Q45 25 40 25 L30 25 Q25 25 25 20 Z');
  cloud.setAttribute('fill', 'currentColor');
  cloud.setAttribute('opacity', '0.7');
  cloud.setAttribute('class', 'aws-cloud');
  
  // Create second cloud
  const cloud2 = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  cloud2.setAttribute('d', 'M55 22 Q55 18 59 18 Q59 14 63 14 Q67 14 67 18 Q71 18 71 22 Q71 26 67 26 L59 26 Q55 26 55 22 Z');
  cloud2.setAttribute('fill', 'currentColor');
  cloud2.setAttribute('opacity', '0.5');
  cloud2.setAttribute('class', 'aws-cloud aws-cloud-2');
  
  svg.appendChild(cloud);
  svg.appendChild(cloud2);
  
  return svg;
}

/**
 * Creates a microservices network animation with pulses
 * @returns {HTMLElement} SVG element with microservices network animation
 */
export function createMicroservicesNetwork() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 100 40');
  svg.setAttribute('class', 'microservices-network-animation');
  svg.setAttribute('width', '100');
  svg.setAttribute('height', '40');
  
  // Create connection lines
  const line1 = document.createElementNS('http://www.w3.org/2000/svg', 'line');
  line1.setAttribute('x1', '25');
  line1.setAttribute('y1', '20');
  line1.setAttribute('x2', '50');
  line1.setAttribute('y2', '10');
  line1.setAttribute('stroke', 'currentColor');
  line1.setAttribute('stroke-width', '1');
  line1.setAttribute('opacity', '0.3');
  
  const line2 = document.createElementNS('http://www.w3.org/2000/svg', 'line');
  line2.setAttribute('x1', '25');
  line2.setAttribute('y1', '20');
  line2.setAttribute('x2', '50');
  line2.setAttribute('y2', '30');
  line2.setAttribute('stroke', 'currentColor');
  line2.setAttribute('stroke-width', '1');
  line2.setAttribute('opacity', '0.3');
  
  const line3 = document.createElementNS('http://www.w3.org/2000/svg', 'line');
  line3.setAttribute('x1', '50');
  line3.setAttribute('y1', '10');
  line3.setAttribute('x2', '75');
  line3.setAttribute('y2', '20');
  line3.setAttribute('stroke', 'currentColor');
  line3.setAttribute('stroke-width', '1');
  line3.setAttribute('opacity', '0.3');
  
  const line4 = document.createElementNS('http://www.w3.org/2000/svg', 'line');
  line4.setAttribute('x1', '50');
  line4.setAttribute('y1', '30');
  line4.setAttribute('x2', '75');
  line4.setAttribute('y2', '20');
  line4.setAttribute('stroke', 'currentColor');
  line4.setAttribute('stroke-width', '1');
  line4.setAttribute('opacity', '0.3');
  
  // Create service nodes
  const service1 = createServiceNode(25, 20, 1);
  const service2 = createServiceNode(50, 10, 2);
  const service3 = createServiceNode(50, 30, 3);
  const service4 = createServiceNode(75, 20, 4);
  
  // Create pulse elements on connections
  const pulse1 = createConnectionPulse(25, 20, 50, 10, 1);
  const pulse2 = createConnectionPulse(25, 20, 50, 30, 2);
  const pulse3 = createConnectionPulse(50, 10, 75, 20, 3);
  
  svg.appendChild(line1);
  svg.appendChild(line2);
  svg.appendChild(line3);
  svg.appendChild(line4);
  svg.appendChild(pulse1);
  svg.appendChild(pulse2);
  svg.appendChild(pulse3);
  svg.appendChild(service1);
  svg.appendChild(service2);
  svg.appendChild(service3);
  svg.appendChild(service4);
  
  return svg;
}

/**
 * Creates a service node element for microservices animation
 * @param {number} x - X position
 * @param {number} y - Y position
 * @param {number} index - Service index
 * @returns {SVGElement} Service node element
 */
function createServiceNode(x, y, index) {
  const node = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  node.setAttribute('cx', x);
  node.setAttribute('cy', y);
  node.setAttribute('r', '4');
  node.setAttribute('fill', 'currentColor');
  node.setAttribute('class', `microservice-node microservice-node-${index}`);
  
  return node;
}

/**
 * Creates a pulse element for microservices connections
 * @param {number} x1 - Start X position
 * @param {number} y1 - Start Y position
 * @param {number} x2 - End X position
 * @param {number} y2 - End Y position
 * @param {number} index - Pulse index
 * @returns {SVGElement} Pulse element
 */
function createConnectionPulse(x1, y1, x2, y2, index) {
  const pulse = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  pulse.setAttribute('cx', x1);
  pulse.setAttribute('cy', y1);
  pulse.setAttribute('r', '2');
  pulse.setAttribute('fill', 'currentColor');
  pulse.setAttribute('class', `microservice-pulse microservice-pulse-${index}`);
  pulse.setAttribute('data-x1', x1);
  pulse.setAttribute('data-y1', y1);
  pulse.setAttribute('data-x2', x2);
  pulse.setAttribute('data-y2', y2);
  
  return pulse;
}

/**
 * Creates a video streaming buffer animation (HLS/DASH)
 * @returns {HTMLElement} SVG element with video buffer animation
 */
export function createVideoBuffer() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 100 40');
  svg.setAttribute('class', 'video-buffer-animation');
  svg.setAttribute('width', '100');
  svg.setAttribute('height', '40');
  
  // Create buffer container
  const container = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  container.setAttribute('x', '15');
  container.setAttribute('y', '15');
  container.setAttribute('width', '70');
  container.setAttribute('height', '10');
  container.setAttribute('fill', 'none');
  container.setAttribute('stroke', 'currentColor');
  container.setAttribute('stroke-width', '1');
  container.setAttribute('rx', '2');
  
  // Create buffer segments
  const segment1 = createBufferSegment(16, 1);
  const segment2 = createBufferSegment(30, 2);
  const segment3 = createBufferSegment(44, 3);
  const segment4 = createBufferSegment(58, 4);
  const segment5 = createBufferSegment(72, 5);
  
  svg.appendChild(container);
  svg.appendChild(segment1);
  svg.appendChild(segment2);
  svg.appendChild(segment3);
  svg.appendChild(segment4);
  svg.appendChild(segment5);
  
  return svg;
}

/**
 * Creates a buffer segment element for video streaming animation
 * @param {number} x - X position
 * @param {number} index - Segment index
 * @returns {SVGElement} Buffer segment element
 */
function createBufferSegment(x, index) {
  const segment = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  segment.setAttribute('x', x);
  segment.setAttribute('y', '16');
  segment.setAttribute('width', '12');
  segment.setAttribute('height', '8');
  segment.setAttribute('fill', 'currentColor');
  segment.setAttribute('rx', '1');
  segment.setAttribute('class', `video-segment video-segment-${index}`);
  
  return segment;
}

/**
 * Creates an Angular component tree animation
 * @returns {HTMLElement} SVG element with Angular component tree animation
 */
export function createAngularComponentTree() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 100 40');
  svg.setAttribute('class', 'angular-tree-animation');
  svg.setAttribute('width', '100');
  svg.setAttribute('height', '40');
  
  // Create tree branches
  const branch1 = document.createElementNS('http://www.w3.org/2000/svg', 'line');
  branch1.setAttribute('x1', '50');
  branch1.setAttribute('y1', '10');
  branch1.setAttribute('x2', '35');
  branch1.setAttribute('y2', '25');
  branch1.setAttribute('stroke', 'currentColor');
  branch1.setAttribute('stroke-width', '1');
  branch1.setAttribute('opacity', '0.3');
  
  const branch2 = document.createElementNS('http://www.w3.org/2000/svg', 'line');
  branch2.setAttribute('x1', '50');
  branch2.setAttribute('y1', '10');
  branch2.setAttribute('x2', '65');
  branch2.setAttribute('y2', '25');
  branch2.setAttribute('stroke', 'currentColor');
  branch2.setAttribute('stroke-width', '1');
  branch2.setAttribute('opacity', '0.3');
  
  // Create component nodes
  const root = createComponentNode(50, 10, 'root');
  const child1 = createComponentNode(35, 25, 'child-1');
  const child2 = createComponentNode(65, 25, 'child-2');
  
  svg.appendChild(branch1);
  svg.appendChild(branch2);
  svg.appendChild(root);
  svg.appendChild(child1);
  svg.appendChild(child2);
  
  return svg;
}

/**
 * Creates a component node element for Angular tree animation
 * @param {number} x - X position
 * @param {number} y - Y position
 * @param {string} type - Component type (root, child-1, child-2)
 * @returns {SVGElement} Component node element
 */
function createComponentNode(x, y, type) {
  const node = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  node.setAttribute('x', x - 5);
  node.setAttribute('y', y - 3);
  node.setAttribute('width', '10');
  node.setAttribute('height', '6');
  node.setAttribute('fill', 'currentColor');
  node.setAttribute('rx', '1');
  node.setAttribute('class', `angular-component angular-component-${type}`);
  
  return node;
}

/**
 * Creates a CI/CD pipeline animation with sequential stages
 * @returns {HTMLElement} SVG element with CI/CD pipeline animation
 */
export function createCIPipeline() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 100 40');
  svg.setAttribute('class', 'cicd-pipeline-animation');
  svg.setAttribute('width', '100');
  svg.setAttribute('height', '40');
  
  // Create pipeline stages
  const stage1 = createPipelineStage(10, 'Build', 1);
  const stage2 = createPipelineStage(30, 'Test', 2);
  const stage3 = createPipelineStage(50, 'Stage', 3);
  const stage4 = createPipelineStage(70, 'Deploy', 4);
  
  // Create arrows between stages
  const arrow1 = createPipelineArrow(24, 20);
  const arrow2 = createPipelineArrow(44, 20);
  const arrow3 = createPipelineArrow(64, 20);
  
  svg.appendChild(stage1);
  svg.appendChild(arrow1);
  svg.appendChild(stage2);
  svg.appendChild(arrow2);
  svg.appendChild(stage3);
  svg.appendChild(arrow3);
  svg.appendChild(stage4);
  
  return svg;
}

/**
 * Creates a pipeline stage element for CI/CD animation
 * @param {number} x - X position
 * @param {string} label - Stage label
 * @param {number} index - Stage index
 * @returns {SVGElement} Pipeline stage element
 */
function createPipelineStage(x, label, index) {
  const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  g.setAttribute('class', `pipeline-stage pipeline-stage-${index}`);
  
  const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  rect.setAttribute('x', x);
  rect.setAttribute('y', '15');
  rect.setAttribute('width', '12');
  rect.setAttribute('height', '10');
  rect.setAttribute('fill', 'currentColor');
  rect.setAttribute('stroke', 'currentColor');
  rect.setAttribute('stroke-width', '1');
  rect.setAttribute('rx', '2');
  rect.setAttribute('opacity', '0.3');
  rect.setAttribute('class', 'pipeline-stage-rect');
  
  g.appendChild(rect);
  
  return g;
}

/**
 * Creates an arrow element for CI/CD pipeline
 * @param {number} x - X position
 * @param {number} y - Y position
 * @returns {SVGElement} Arrow element
 */
function createPipelineArrow(x, y) {
  const arrow = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  arrow.setAttribute('d', `M${x} ${y} L${x+4} ${y} L${x+2} ${y-2} M${x+4} ${y} L${x+2} ${y+2}`);
  arrow.setAttribute('stroke', 'currentColor');
  arrow.setAttribute('stroke-width', '1');
  arrow.setAttribute('fill', 'none');
  arrow.setAttribute('opacity', '0.3');
  
  return arrow;
}


/**
 * Creates a Java coffee cup animation with steam
 * @returns {HTMLElement} SVG element with Java coffee cup animation
 */
export function createJavaCup() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 100 40');
  svg.setAttribute('class', 'java-cup-animation');
  svg.setAttribute('width', '100');
  svg.setAttribute('height', '40');
  
  // Create coffee inside cup (darker fill)
  const coffee = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  coffee.setAttribute('d', 'M36 18 L36 28 Q36 29.5 37.5 29.5 L52.5 29.5 Q54 29.5 54 28 L54 18 Z');
  coffee.setAttribute('fill', 'currentColor');
  coffee.setAttribute('opacity', '0.3');
  
  // Create coffee cup outline
  const cup = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  cup.setAttribute('d', 'M35 15 L35 28 Q35 30 37 30 L53 30 Q55 30 55 28 L55 15 Z');
  cup.setAttribute('fill', 'none');
  cup.setAttribute('stroke', 'currentColor');
  cup.setAttribute('stroke-width', '2.5');
  cup.setAttribute('stroke-linejoin', 'round');
  
  // Create handle with better curve
  const handle = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  handle.setAttribute('d', 'M55 18 Q62 18 62 22 Q62 26 55 26');
  handle.setAttribute('fill', 'none');
  handle.setAttribute('stroke', 'currentColor');
  handle.setAttribute('stroke-width', '2.5');
  handle.setAttribute('stroke-linecap', 'round');
  
  // Create saucer/plate under cup
  const saucer = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse');
  saucer.setAttribute('cx', '45');
  saucer.setAttribute('cy', '31');
  saucer.setAttribute('rx', '14');
  saucer.setAttribute('ry', '2');
  saucer.setAttribute('fill', 'none');
  saucer.setAttribute('stroke', 'currentColor');
  saucer.setAttribute('stroke-width', '2');
  
  // Create multiple steam lines with varying curves
  const steam1 = createSteamLine(38, 15, 1, 'left');
  const steam2 = createSteamLine(45, 15, 2, 'center');
  const steam3 = createSteamLine(52, 15, 3, 'right');
  
  svg.appendChild(saucer);
  svg.appendChild(coffee);
  svg.appendChild(cup);
  svg.appendChild(handle);
  svg.appendChild(steam1);
  svg.appendChild(steam2);
  svg.appendChild(steam3);
  
  return svg;
}

/**
 * Creates a steam line for Java animation
 * @param {number} x - X position
 * @param {number} y - Y position
 * @param {number} index - Steam line index
 * @param {string} direction - Direction of steam curve ('left', 'center', 'right')
 * @returns {SVGElement} Steam line element
 */
function createSteamLine(x, y, index, direction) {
  const steam = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  
  // Create different curves based on direction
  let pathData;
  if (direction === 'left') {
    pathData = `M${x} ${y} Q${x-3} ${y-4} ${x-1} ${y-8} Q${x+2} ${y-12} ${x} ${y-16}`;
  } else if (direction === 'right') {
    pathData = `M${x} ${y} Q${x+3} ${y-4} ${x+1} ${y-8} Q${x-2} ${y-12} ${x} ${y-16}`;
  } else {
    pathData = `M${x} ${y} Q${x-2} ${y-4} ${x} ${y-8} Q${x+2} ${y-12} ${x} ${y-16}`;
  }
  
  steam.setAttribute('d', pathData);
  steam.setAttribute('fill', 'none');
  steam.setAttribute('stroke', 'currentColor');
  steam.setAttribute('stroke-width', '2');
  steam.setAttribute('stroke-linecap', 'round');
  steam.setAttribute('opacity', '0.7');
  steam.setAttribute('class', `java-steam java-steam-${index}`);
  
  return steam;
}

/**
 * Creates a Spring Boot leaf animation with growth effect
 * @returns {HTMLElement} SVG element with Spring leaf animation
 */
export function createSpringLeaf() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 100 40');
  svg.setAttribute('class', 'spring-leaf-animation');
  svg.setAttribute('width', '100');
  svg.setAttribute('height', '40');
  
  // Create central stem
  const stem = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  stem.setAttribute('d', 'M50 32 L50 8');
  stem.setAttribute('fill', 'none');
  stem.setAttribute('stroke', 'currentColor');
  stem.setAttribute('stroke-width', '2.5');
  stem.setAttribute('stroke-linecap', 'round');
  
  // Create multiple leaves on both sides
  const leaf1 = createLeaf(42, 26, 'left', 1);
  const leaf2 = createLeaf(58, 22, 'right', 2);
  const leaf3 = createLeaf(40, 18, 'left', 3);
  const leaf4 = createLeaf(60, 14, 'right', 4);
  const leaf5 = createLeaf(42, 10, 'left', 5);
  
  svg.appendChild(stem);
  svg.appendChild(leaf1);
  svg.appendChild(leaf2);
  svg.appendChild(leaf3);
  svg.appendChild(leaf4);
  svg.appendChild(leaf5);
  
  return svg;
}

/**
 * Creates a leaf element for Spring animation
 * @param {number} x - X position
 * @param {number} y - Y position
 * @param {string} side - Side of leaf ('left' or 'right')
 * @param {number} index - Leaf index
 * @returns {SVGElement} Leaf element
 */
function createLeaf(x, y, side, index) {
  const leaf = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse');
  leaf.setAttribute('cx', x);
  leaf.setAttribute('cy', y);
  leaf.setAttribute('rx', '5');
  leaf.setAttribute('ry', '8');
  leaf.setAttribute('fill', 'currentColor');
  leaf.setAttribute('opacity', '0.8');
  leaf.setAttribute('class', `spring-leaf spring-leaf-${index}`);
  
  if (side === 'left') {
    leaf.setAttribute('transform', `rotate(-40 ${x} ${y})`);
  } else {
    leaf.setAttribute('transform', `rotate(40 ${x} ${y})`);
  }
  
  return leaf;
}

/**
 * Creates a Python snake animation with slithering effect
 * @returns {HTMLElement} SVG element with Python snake animation
 */
export function createPythonSnake() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 100 40');
  svg.setAttribute('class', 'python-snake-animation');
  svg.setAttribute('width', '100');
  svg.setAttribute('height', '40');
  
  // Create snake body with wavy path - animated path
  const snake = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  snake.setAttribute('d', 'M10 20 Q20 15 30 20 T50 20 T70 20 T90 20');
  snake.setAttribute('fill', 'none');
  snake.setAttribute('stroke', 'currentColor');
  snake.setAttribute('stroke-width', '4');
  snake.setAttribute('stroke-linecap', 'round');
  snake.setAttribute('class', 'python-snake-body');
  
  // Create snake head (larger circle)
  const head = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  head.setAttribute('cx', '90');
  head.setAttribute('cy', '20');
  head.setAttribute('r', '5');
  head.setAttribute('fill', 'currentColor');
  head.setAttribute('class', 'python-snake-head');
  
  // Create eyes
  const eye1 = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  eye1.setAttribute('cx', '91');
  eye1.setAttribute('cy', '18');
  eye1.setAttribute('r', '1.5');
  eye1.setAttribute('fill', '#1a1a1a');
  
  const eye2 = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  eye2.setAttribute('cx', '91');
  eye2.setAttribute('cy', '22');
  eye2.setAttribute('r', '1.5');
  eye2.setAttribute('fill', '#1a1a1a');
  
  // Create tail segments for more detail
  const tailSegment1 = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  tailSegment1.setAttribute('cx', '10');
  tailSegment1.setAttribute('cy', '20');
  tailSegment1.setAttribute('r', '2');
  tailSegment1.setAttribute('fill', 'currentColor');
  tailSegment1.setAttribute('class', 'python-tail');
  
  svg.appendChild(snake);
  svg.appendChild(tailSegment1);
  svg.appendChild(head);
  svg.appendChild(eye1);
  svg.appendChild(eye2);
  
  return svg;
}

/**
 * Creates a Django gear animation with rotation effect
 * @returns {HTMLElement} SVG element with Django gear animation
 */
export function createDjangoGear() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 100 40');
  svg.setAttribute('class', 'django-gear-animation');
  svg.setAttribute('width', '100');
  svg.setAttribute('height', '40');
  
  // Create gear group
  const gear = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  gear.setAttribute('class', 'django-gear');
  
  // Create gear teeth (8 teeth around the circle)
  for (let i = 0; i < 8; i++) {
    const angle = (i * 45) * Math.PI / 180;
    const x1 = 50 + Math.cos(angle) * 10;
    const y1 = 20 + Math.sin(angle) * 10;
    const x2 = 50 + Math.cos(angle) * 15;
    const y2 = 20 + Math.sin(angle) * 15;
    
    const tooth = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    tooth.setAttribute('x1', x1);
    tooth.setAttribute('y1', y1);
    tooth.setAttribute('x2', x2);
    tooth.setAttribute('y2', y2);
    tooth.setAttribute('stroke', 'currentColor');
    tooth.setAttribute('stroke-width', '3');
    tooth.setAttribute('stroke-linecap', 'round');
    
    gear.appendChild(tooth);
  }
  
  // Create outer gear circle
  const outerCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  outerCircle.setAttribute('cx', '50');
  outerCircle.setAttribute('cy', '20');
  outerCircle.setAttribute('r', '10');
  outerCircle.setAttribute('fill', 'none');
  outerCircle.setAttribute('stroke', 'currentColor');
  outerCircle.setAttribute('stroke-width', '2.5');
  
  // Create inner circle (center hole)
  const innerCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  innerCircle.setAttribute('cx', '50');
  innerCircle.setAttribute('cy', '20');
  innerCircle.setAttribute('r', '4');
  innerCircle.setAttribute('fill', 'currentColor');
  innerCircle.setAttribute('opacity', '0.3');
  
  gear.appendChild(outerCircle);
  gear.appendChild(innerCircle);
  
  svg.appendChild(gear);
  
  return svg;
}
