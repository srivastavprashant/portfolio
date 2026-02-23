/**
 * Unit tests for technology-specific animations
 * Feature: portfolio-website
 * Tests Requirements: 13.1, 13.2, 13.3, 5.5, 5.6
 */

import { describe, it, expect, beforeEach } from 'vitest';
import { 
  createKafkaPipe,
  createRedisCache,
  createWebSocketPulse,
  createDockerContainer,
  createKubernetesPods,
  createDatabaseRows,
  createMongoDBStack,
  getAnimationForTech, 
  applyTechAnimation 
} from '../../../src/animations/tech-animations.js';

describe('Tech Animations - Kafka Pipeline', () => {
  describe('createKafkaPipe', () => {
    it('should create an SVG element', () => {
      const svg = createKafkaPipe();
      
      expect(svg).toBeDefined();
      expect(svg.tagName.toLowerCase()).toBe('svg');
    });

    it('should have correct viewBox and dimensions', () => {
      const svg = createKafkaPipe();
      
      expect(svg.getAttribute('viewBox')).toBe('0 0 100 40');
      expect(svg.getAttribute('width')).toBe('100');
      expect(svg.getAttribute('height')).toBe('40');
    });

    it('should have kafka-pipe-animation class', () => {
      const svg = createKafkaPipe();
      
      expect(svg.getAttribute('class')).toBe('kafka-pipe-animation');
    });

    it('should contain a pipe element (rect)', () => {
      const svg = createKafkaPipe();
      const rects = svg.querySelectorAll('rect');
      
      // Should have 1 pipe + 3 packets = 4 rects total
      expect(rects.length).toBe(4);
    });

    it('should contain data packets with kafka-packet class', () => {
      const svg = createKafkaPipe();
      const packets = svg.querySelectorAll('.kafka-packet');
      
      expect(packets.length).toBe(3);
    });
  });
});

describe('Tech Animations - Redis Cache', () => {
  describe('createRedisCache', () => {
    it('should create an SVG element', () => {
      const svg = createRedisCache();
      
      expect(svg).toBeDefined();
      expect(svg.tagName.toLowerCase()).toBe('svg');
    });

    it('should have correct viewBox and dimensions', () => {
      const svg = createRedisCache();
      
      expect(svg.getAttribute('viewBox')).toBe('0 0 100 40');
      expect(svg.getAttribute('width')).toBe('100');
      expect(svg.getAttribute('height')).toBe('40');
    });

    it('should have redis-cache-animation class', () => {
      const svg = createRedisCache();
      
      expect(svg.getAttribute('class')).toBe('redis-cache-animation');
    });

    it('should contain a lightning bolt element', () => {
      const svg = createRedisCache();
      const lightning = svg.querySelector('.redis-lightning');
      
      expect(lightning).toBeDefined();
      expect(lightning.tagName.toLowerCase()).toBe('path');
    });

    it('should contain sparkle elements', () => {
      const svg = createRedisCache();
      const sparkles = svg.querySelectorAll('.redis-sparkle');
      
      expect(sparkles.length).toBe(4);
    });

    it('should have sparkles as path elements', () => {
      const svg = createRedisCache();
      const sparkles = svg.querySelectorAll('.redis-sparkle');
      
      sparkles.forEach(sparkle => {
        expect(sparkle.tagName.toLowerCase()).toBe('path');
      });
    });
  });
});

describe('Tech Animations - WebSocket Pulse', () => {
  describe('createWebSocketPulse', () => {
    it('should create an SVG element', () => {
      const svg = createWebSocketPulse();
      
      expect(svg).toBeDefined();
      expect(svg.tagName.toLowerCase()).toBe('svg');
    });

    it('should have correct viewBox and dimensions', () => {
      const svg = createWebSocketPulse();
      
      expect(svg.getAttribute('viewBox')).toBe('0 0 100 40');
      expect(svg.getAttribute('width')).toBe('100');
      expect(svg.getAttribute('height')).toBe('40');
    });

    it('should have websocket-pulse-animation class', () => {
      const svg = createWebSocketPulse();
      
      expect(svg.getAttribute('class')).toBe('websocket-pulse-animation');
    });

    it('should contain a connection line', () => {
      const svg = createWebSocketPulse();
      const line = svg.querySelector('line');
      
      expect(line).toBeDefined();
      expect(line.tagName.toLowerCase()).toBe('line');
    });

    it('should contain two endpoint nodes (circles)', () => {
      const svg = createWebSocketPulse();
      const circles = svg.querySelectorAll('circle');
      
      // Should have 2 endpoints + 2 pulses = 4 circles total
      expect(circles.length).toBe(4);
    });

    it('should contain bidirectional pulse elements', () => {
      const svg = createWebSocketPulse();
      const pulseRight = svg.querySelector('.websocket-pulse-right');
      const pulseLeft = svg.querySelector('.websocket-pulse-left');
      
      expect(pulseRight).toBeDefined();
      expect(pulseLeft).toBeDefined();
    });

    it('should have pulses as circle elements', () => {
      const svg = createWebSocketPulse();
      const pulseRight = svg.querySelector('.websocket-pulse-right');
      const pulseLeft = svg.querySelector('.websocket-pulse-left');
      
      expect(pulseRight.tagName.toLowerCase()).toBe('circle');
      expect(pulseLeft.tagName.toLowerCase()).toBe('circle');
    });
  });
});

describe('Tech Animations - Docker Container', () => {
  describe('createDockerContainer', () => {
    it('should create an SVG element', () => {
      const svg = createDockerContainer();
      
      expect(svg).toBeDefined();
      expect(svg.tagName.toLowerCase()).toBe('svg');
    });

    it('should have correct viewBox and dimensions', () => {
      const svg = createDockerContainer();
      
      expect(svg.getAttribute('viewBox')).toBe('0 0 100 40');
      expect(svg.getAttribute('width')).toBe('100');
      expect(svg.getAttribute('height')).toBe('40');
    });

    it('should have docker-container-animation class', () => {
      const svg = createDockerContainer();
      
      expect(svg.getAttribute('class')).toBe('docker-container-animation');
    });

    it('should contain three container boxes', () => {
      const svg = createDockerContainer();
      const containers = svg.querySelectorAll('.docker-container');
      
      expect(containers.length).toBe(3);
    });

    it('should have containers as rect elements', () => {
      const svg = createDockerContainer();
      const containers = svg.querySelectorAll('.docker-container');
      
      containers.forEach(container => {
        expect(container.tagName.toLowerCase()).toBe('rect');
      });
    });

    it('should have containers with sequential classes for animation delay', () => {
      const svg = createDockerContainer();
      const container1 = svg.querySelector('.docker-container-1');
      const container2 = svg.querySelector('.docker-container-2');
      const container3 = svg.querySelector('.docker-container-3');
      
      expect(container1).toBeDefined();
      expect(container2).toBeDefined();
      expect(container3).toBeDefined();
    });
  });
});

describe('Tech Animations - Kubernetes Pods', () => {
  describe('createKubernetesPods', () => {
    it('should create an SVG element', () => {
      const svg = createKubernetesPods();
      
      expect(svg).toBeDefined();
      expect(svg.tagName.toLowerCase()).toBe('svg');
    });

    it('should have correct viewBox and dimensions', () => {
      const svg = createKubernetesPods();
      
      expect(svg.getAttribute('viewBox')).toBe('0 0 100 40');
      expect(svg.getAttribute('width')).toBe('100');
      expect(svg.getAttribute('height')).toBe('40');
    });

    it('should have kubernetes-pods-animation class', () => {
      const svg = createKubernetesPods();
      
      expect(svg.getAttribute('class')).toBe('kubernetes-pods-animation');
    });

    it('should contain six pod boxes', () => {
      const svg = createKubernetesPods();
      const pods = svg.querySelectorAll('.kubernetes-pod');
      
      expect(pods.length).toBe(6);
    });

    it('should have pods as rect elements', () => {
      const svg = createKubernetesPods();
      const pods = svg.querySelectorAll('.kubernetes-pod');
      
      pods.forEach(pod => {
        expect(pod.tagName.toLowerCase()).toBe('rect');
      });
    });

    it('should have pods with sequential classes for animation delay', () => {
      const svg = createKubernetesPods();
      
      for (let i = 1; i <= 6; i++) {
        const pod = svg.querySelector(`.kubernetes-pod-${i}`);
        expect(pod).toBeDefined();
      }
    });
  });
});

describe('Tech Animations - Database Rows (PostgreSQL/MySQL)', () => {
  describe('createDatabaseRows', () => {
    it('should create an SVG element', () => {
      const svg = createDatabaseRows();
      
      expect(svg).toBeDefined();
      expect(svg.tagName.toLowerCase()).toBe('svg');
    });

    it('should have correct viewBox and dimensions', () => {
      const svg = createDatabaseRows();
      
      expect(svg.getAttribute('viewBox')).toBe('0 0 100 40');
      expect(svg.getAttribute('width')).toBe('100');
      expect(svg.getAttribute('height')).toBe('40');
    });

    it('should have database-rows-animation class', () => {
      const svg = createDatabaseRows();
      
      expect(svg.getAttribute('class')).toBe('database-rows-animation');
    });

    it('should contain four database rows', () => {
      const svg = createDatabaseRows();
      const rows = svg.querySelectorAll('.database-row');
      
      expect(rows.length).toBe(4);
    });

    it('should have rows as rect elements', () => {
      const svg = createDatabaseRows();
      const rows = svg.querySelectorAll('.database-row');
      
      rows.forEach(row => {
        expect(row.tagName.toLowerCase()).toBe('rect');
      });
    });

    it('should have rows with sequential classes for animation delay', () => {
      const svg = createDatabaseRows();
      
      for (let i = 1; i <= 4; i++) {
        const row = svg.querySelector(`.database-row-${i}`);
        expect(row).toBeDefined();
      }
    });

    it('should contain a table header element', () => {
      const svg = createDatabaseRows();
      const rects = svg.querySelectorAll('rect');
      
      // Should have 1 header + 4 rows = 5 rects total
      expect(rects.length).toBe(5);
    });
  });
});

describe('Tech Animations - MongoDB Stack', () => {
  describe('createMongoDBStack', () => {
    it('should create an SVG element', () => {
      const svg = createMongoDBStack();
      
      expect(svg).toBeDefined();
      expect(svg.tagName.toLowerCase()).toBe('svg');
    });

    it('should have correct viewBox and dimensions', () => {
      const svg = createMongoDBStack();
      
      expect(svg.getAttribute('viewBox')).toBe('0 0 100 40');
      expect(svg.getAttribute('width')).toBe('100');
      expect(svg.getAttribute('height')).toBe('40');
    });

    it('should have mongodb-stack-animation class', () => {
      const svg = createMongoDBStack();
      
      expect(svg.getAttribute('class')).toBe('mongodb-stack-animation');
    });

    it('should contain four documents', () => {
      const svg = createMongoDBStack();
      const documents = svg.querySelectorAll('.mongodb-document');
      
      expect(documents.length).toBe(4);
    });

    it('should have documents as group elements', () => {
      const svg = createMongoDBStack();
      const documents = svg.querySelectorAll('.mongodb-document');
      
      documents.forEach(doc => {
        expect(doc.tagName.toLowerCase()).toBe('g');
      });
    });

    it('should have documents with sequential classes for animation delay', () => {
      const svg = createMongoDBStack();
      
      for (let i = 1; i <= 4; i++) {
        const doc = svg.querySelector(`.mongodb-document-${i}`);
        expect(doc).toBeDefined();
      }
    });

    it('should have document content lines', () => {
      const svg = createMongoDBStack();
      const lines = svg.querySelectorAll('line');
      
      // Each document has 2 lines, 4 documents = 8 lines
      expect(lines.length).toBe(8);
    });
  });
});

describe('Tech Animations - Animation Mapping', () => {
  describe('getAnimationForTech', () => {
    it('should return createKafkaPipe for "kafka"', () => {
      const animationFn = getAnimationForTech('kafka');
      
      expect(animationFn).toBe(createKafkaPipe);
    });

    it('should return createKafkaPipe for "apache kafka"', () => {
      const animationFn = getAnimationForTech('apache kafka');
      
      expect(animationFn).toBe(createKafkaPipe);
    });

    it('should return createRedisCache for "redis"', () => {
      const animationFn = getAnimationForTech('redis');
      
      expect(animationFn).toBe(createRedisCache);
    });

    it('should return createWebSocketPulse for "websocket"', () => {
      const animationFn = getAnimationForTech('websocket');
      
      expect(animationFn).toBe(createWebSocketPulse);
    });

    it('should return createWebSocketPulse for "websockets"', () => {
      const animationFn = getAnimationForTech('websockets');
      
      expect(animationFn).toBe(createWebSocketPulse);
    });

    it('should return createDockerContainer for "docker"', () => {
      const animationFn = getAnimationForTech('docker');
      
      expect(animationFn).toBe(createDockerContainer);
    });

    it('should return createKubernetesPods for "kubernetes"', () => {
      const animationFn = getAnimationForTech('kubernetes');
      
      expect(animationFn).toBe(createKubernetesPods);
    });

    it('should return createKubernetesPods for "k8s"', () => {
      const animationFn = getAnimationForTech('k8s');
      
      expect(animationFn).toBe(createKubernetesPods);
    });

    it('should return createDatabaseRows for "postgresql"', () => {
      const animationFn = getAnimationForTech('postgresql');
      
      expect(animationFn).toBe(createDatabaseRows);
    });

    it('should return createDatabaseRows for "postgres"', () => {
      const animationFn = getAnimationForTech('postgres');
      
      expect(animationFn).toBe(createDatabaseRows);
    });

    it('should return createDatabaseRows for "mysql"', () => {
      const animationFn = getAnimationForTech('mysql');
      
      expect(animationFn).toBe(createDatabaseRows);
    });

    it('should return createMongoDBStack for "mongodb"', () => {
      const animationFn = getAnimationForTech('mongodb');
      
      expect(animationFn).toBe(createMongoDBStack);
    });

    it('should return createMongoDBStack for "mongo"', () => {
      const animationFn = getAnimationForTech('mongo');
      
      expect(animationFn).toBe(createMongoDBStack);
    });

    it('should be case-insensitive', () => {
      expect(getAnimationForTech('KAFKA')).toBe(createKafkaPipe);
      expect(getAnimationForTech('Redis')).toBe(createRedisCache);
      expect(getAnimationForTech('REDIS')).toBe(createRedisCache);
      expect(getAnimationForTech('WebSocket')).toBe(createWebSocketPulse);
      expect(getAnimationForTech('WEBSOCKETS')).toBe(createWebSocketPulse);
      expect(getAnimationForTech('Docker')).toBe(createDockerContainer);
      expect(getAnimationForTech('DOCKER')).toBe(createDockerContainer);
      expect(getAnimationForTech('KUBERNETES')).toBe(createKubernetesPods);
      expect(getAnimationForTech('K8S')).toBe(createKubernetesPods);
      expect(getAnimationForTech('PostgreSQL')).toBe(createDatabaseRows);
      expect(getAnimationForTech('MYSQL')).toBe(createDatabaseRows);
      expect(getAnimationForTech('MongoDB')).toBe(createMongoDBStack);
      expect(getAnimationForTech('MONGO')).toBe(createMongoDBStack);
    });

    it('should handle whitespace', () => {
      expect(getAnimationForTech('  kafka  ')).toBe(createKafkaPipe);
      expect(getAnimationForTech('  redis  ')).toBe(createRedisCache);
      expect(getAnimationForTech('  websocket  ')).toBe(createWebSocketPulse);
      expect(getAnimationForTech('  docker  ')).toBe(createDockerContainer);
      expect(getAnimationForTech('  kubernetes  ')).toBe(createKubernetesPods);
      expect(getAnimationForTech('  postgresql  ')).toBe(createDatabaseRows);
      expect(getAnimationForTech('  mongodb  ')).toBe(createMongoDBStack);
    });

    it('should return null for unknown technologies', () => {
      const animationFn = getAnimationForTech('unknown-tech');
      
      expect(animationFn).toBeNull();
    });
  });

  describe('applyTechAnimation', () => {
    let container;

    beforeEach(() => {
      container = document.createElement('div');
    });

    it('should apply Kafka animation to element', () => {
      const result = applyTechAnimation(container, 'kafka');
      
      expect(result).toBe(true);
      expect(container.querySelector('.kafka-pipe-animation')).toBeDefined();
    });

    it('should apply Redis animation to element', () => {
      const result = applyTechAnimation(container, 'redis');
      
      expect(result).toBe(true);
      expect(container.querySelector('.redis-cache-animation')).toBeDefined();
    });

    it('should apply WebSocket animation to element', () => {
      const result = applyTechAnimation(container, 'websocket');
      
      expect(result).toBe(true);
      expect(container.querySelector('.websocket-pulse-animation')).toBeDefined();
    });

    it('should apply Docker animation to element', () => {
      const result = applyTechAnimation(container, 'docker');
      
      expect(result).toBe(true);
      expect(container.querySelector('.docker-container-animation')).toBeDefined();
    });

    it('should apply Kubernetes animation to element', () => {
      const result = applyTechAnimation(container, 'kubernetes');
      
      expect(result).toBe(true);
      expect(container.querySelector('.kubernetes-pods-animation')).toBeDefined();
    });

    it('should apply PostgreSQL animation to element', () => {
      const result = applyTechAnimation(container, 'postgresql');
      
      expect(result).toBe(true);
      expect(container.querySelector('.database-rows-animation')).toBeDefined();
    });

    it('should apply MySQL animation to element', () => {
      const result = applyTechAnimation(container, 'mysql');
      
      expect(result).toBe(true);
      expect(container.querySelector('.database-rows-animation')).toBeDefined();
    });

    it('should apply MongoDB animation to element', () => {
      const result = applyTechAnimation(container, 'mongodb');
      
      expect(result).toBe(true);
      expect(container.querySelector('.mongodb-stack-animation')).toBeDefined();
    });

    it('should return false for unknown technology', () => {
      const result = applyTechAnimation(container, 'unknown-tech');
      
      expect(result).toBe(false);
      expect(container.children.length).toBe(0);
    });

    it('should append animation element to container', () => {
      applyTechAnimation(container, 'kafka');
      
      expect(container.children.length).toBe(1);
      expect(container.children[0].tagName.toLowerCase()).toBe('svg');
    });
  });
});
      

describe('Tech Animations - AWS Cloud', () => {
  describe('createAWSCloud', () => {
    it('should create an SVG element', async () => {
      const { createAWSCloud } = await import('../../../src/animations/tech-animations.js');
      const svg = createAWSCloud();
      
      expect(svg).toBeDefined();
      expect(svg.tagName.toLowerCase()).toBe('svg');
    });

    it('should have correct viewBox and dimensions', async () => {
      const { createAWSCloud } = await import('../../../src/animations/tech-animations.js');
      const svg = createAWSCloud();
      
      expect(svg.getAttribute('viewBox')).toBe('0 0 100 40');
      expect(svg.getAttribute('width')).toBe('100');
      expect(svg.getAttribute('height')).toBe('40');
    });

    it('should have aws-cloud-animation class', async () => {
      const { createAWSCloud } = await import('../../../src/animations/tech-animations.js');
      const svg = createAWSCloud();
      
      expect(svg.getAttribute('class')).toBe('aws-cloud-animation');
    });

    it('should contain cloud elements', async () => {
      const { createAWSCloud } = await import('../../../src/animations/tech-animations.js');
      const svg = createAWSCloud();
      const clouds = svg.querySelectorAll('.aws-cloud');
      
      expect(clouds.length).toBe(2);
    });

    it('should have clouds as path elements', async () => {
      const { createAWSCloud } = await import('../../../src/animations/tech-animations.js');
      const svg = createAWSCloud();
      const clouds = svg.querySelectorAll('.aws-cloud');
      
      clouds.forEach(cloud => {
        expect(cloud.tagName.toLowerCase()).toBe('path');
      });
    });
  });
});

describe('Tech Animations - Microservices Network', () => {
  describe('createMicroservicesNetwork', () => {
    it('should create an SVG element', async () => {
      const { createMicroservicesNetwork } = await import('../../../src/animations/tech-animations.js');
      const svg = createMicroservicesNetwork();
      
      expect(svg).toBeDefined();
      expect(svg.tagName.toLowerCase()).toBe('svg');
    });

    it('should have correct viewBox and dimensions', async () => {
      const { createMicroservicesNetwork } = await import('../../../src/animations/tech-animations.js');
      const svg = createMicroservicesNetwork();
      
      expect(svg.getAttribute('viewBox')).toBe('0 0 100 40');
      expect(svg.getAttribute('width')).toBe('100');
      expect(svg.getAttribute('height')).toBe('40');
    });

    it('should have microservices-network-animation class', async () => {
      const { createMicroservicesNetwork } = await import('../../../src/animations/tech-animations.js');
      const svg = createMicroservicesNetwork();
      
      expect(svg.getAttribute('class')).toBe('microservices-network-animation');
    });

    it('should contain connection lines', async () => {
      const { createMicroservicesNetwork } = await import('../../../src/animations/tech-animations.js');
      const svg = createMicroservicesNetwork();
      const lines = svg.querySelectorAll('line');
      
      expect(lines.length).toBeGreaterThanOrEqual(4);
    });

    it('should contain service nodes', async () => {
      const { createMicroservicesNetwork } = await import('../../../src/animations/tech-animations.js');
      const svg = createMicroservicesNetwork();
      const nodes = svg.querySelectorAll('.microservice-node');
      
      expect(nodes.length).toBe(4);
    });

    it('should contain pulse elements', async () => {
      const { createMicroservicesNetwork } = await import('../../../src/animations/tech-animations.js');
      const svg = createMicroservicesNetwork();
      const pulses = svg.querySelectorAll('.microservice-pulse');
      
      expect(pulses.length).toBe(3);
    });
  });
});

describe('Tech Animations - Video Buffer', () => {
  describe('createVideoBuffer', () => {
    it('should create an SVG element', async () => {
      const { createVideoBuffer } = await import('../../../src/animations/tech-animations.js');
      const svg = createVideoBuffer();
      
      expect(svg).toBeDefined();
      expect(svg.tagName.toLowerCase()).toBe('svg');
    });

    it('should have correct viewBox and dimensions', async () => {
      const { createVideoBuffer } = await import('../../../src/animations/tech-animations.js');
      const svg = createVideoBuffer();
      
      expect(svg.getAttribute('viewBox')).toBe('0 0 100 40');
      expect(svg.getAttribute('width')).toBe('100');
      expect(svg.getAttribute('height')).toBe('40');
    });

    it('should have video-buffer-animation class', async () => {
      const { createVideoBuffer } = await import('../../../src/animations/tech-animations.js');
      const svg = createVideoBuffer();
      
      expect(svg.getAttribute('class')).toBe('video-buffer-animation');
    });

    it('should contain buffer segments', async () => {
      const { createVideoBuffer } = await import('../../../src/animations/tech-animations.js');
      const svg = createVideoBuffer();
      const segments = svg.querySelectorAll('.video-segment');
      
      expect(segments.length).toBe(5);
    });

    it('should have segments as rect elements', async () => {
      const { createVideoBuffer } = await import('../../../src/animations/tech-animations.js');
      const svg = createVideoBuffer();
      const segments = svg.querySelectorAll('.video-segment');
      
      segments.forEach(segment => {
        expect(segment.tagName.toLowerCase()).toBe('rect');
      });
    });

    it('should have segments with sequential classes for animation delay', async () => {
      const { createVideoBuffer } = await import('../../../src/animations/tech-animations.js');
      const svg = createVideoBuffer();
      
      for (let i = 1; i <= 5; i++) {
        const segment = svg.querySelector(`.video-segment-${i}`);
        expect(segment).toBeDefined();
      }
    });
  });
});

describe('Tech Animations - Angular Component Tree', () => {
  describe('createAngularComponentTree', () => {
    it('should create an SVG element', async () => {
      const { createAngularComponentTree } = await import('../../../src/animations/tech-animations.js');
      const svg = createAngularComponentTree();
      
      expect(svg).toBeDefined();
      expect(svg.tagName.toLowerCase()).toBe('svg');
    });

    it('should have correct viewBox and dimensions', async () => {
      const { createAngularComponentTree } = await import('../../../src/animations/tech-animations.js');
      const svg = createAngularComponentTree();
      
      expect(svg.getAttribute('viewBox')).toBe('0 0 100 40');
      expect(svg.getAttribute('width')).toBe('100');
      expect(svg.getAttribute('height')).toBe('40');
    });

    it('should have angular-tree-animation class', async () => {
      const { createAngularComponentTree } = await import('../../../src/animations/tech-animations.js');
      const svg = createAngularComponentTree();
      
      expect(svg.getAttribute('class')).toBe('angular-tree-animation');
    });

    it('should contain tree branches', async () => {
      const { createAngularComponentTree } = await import('../../../src/animations/tech-animations.js');
      const svg = createAngularComponentTree();
      const branches = svg.querySelectorAll('line');
      
      expect(branches.length).toBe(2);
    });

    it('should contain component nodes', async () => {
      const { createAngularComponentTree } = await import('../../../src/animations/tech-animations.js');
      const svg = createAngularComponentTree();
      const components = svg.querySelectorAll('.angular-component');
      
      expect(components.length).toBe(3);
    });

    it('should have root and child components', async () => {
      const { createAngularComponentTree } = await import('../../../src/animations/tech-animations.js');
      const svg = createAngularComponentTree();
      const root = svg.querySelector('.angular-component-root');
      const child1 = svg.querySelector('.angular-component-child-1');
      const child2 = svg.querySelector('.angular-component-child-2');
      
      expect(root).toBeDefined();
      expect(child1).toBeDefined();
      expect(child2).toBeDefined();
    });
  });
});

describe('Tech Animations - CI/CD Pipeline', () => {
  describe('createCIPipeline', () => {
    it('should create an SVG element', async () => {
      const { createCIPipeline } = await import('../../../src/animations/tech-animations.js');
      const svg = createCIPipeline();
      
      expect(svg).toBeDefined();
      expect(svg.tagName.toLowerCase()).toBe('svg');
    });

    it('should have correct viewBox and dimensions', async () => {
      const { createCIPipeline } = await import('../../../src/animations/tech-animations.js');
      const svg = createCIPipeline();
      
      expect(svg.getAttribute('viewBox')).toBe('0 0 100 40');
      expect(svg.getAttribute('width')).toBe('100');
      expect(svg.getAttribute('height')).toBe('40');
    });

    it('should have cicd-pipeline-animation class', async () => {
      const { createCIPipeline } = await import('../../../src/animations/tech-animations.js');
      const svg = createCIPipeline();
      
      expect(svg.getAttribute('class')).toBe('cicd-pipeline-animation');
    });

    it('should contain four pipeline stages', async () => {
      const { createCIPipeline } = await import('../../../src/animations/tech-animations.js');
      const svg = createCIPipeline();
      const stages = svg.querySelectorAll('.pipeline-stage');
      
      expect(stages.length).toBe(4);
    });

    it('should have stages with sequential classes for animation delay', async () => {
      const { createCIPipeline } = await import('../../../src/animations/tech-animations.js');
      const svg = createCIPipeline();
      
      for (let i = 1; i <= 4; i++) {
        const stage = svg.querySelector(`.pipeline-stage-${i}`);
        expect(stage).toBeDefined();
      }
    });

    it('should contain arrows between stages', async () => {
      const { createCIPipeline } = await import('../../../src/animations/tech-animations.js');
      const svg = createCIPipeline();
      const arrows = svg.querySelectorAll('path');
      
      expect(arrows.length).toBe(3);
    });
  });
});

describe('Tech Animations - Extended Animation Mapping', () => {
  describe('getAnimationForTech - Cloud and Infrastructure', () => {
    it('should return createAWSCloud for "aws"', async () => {
      const { getAnimationForTech, createAWSCloud } = await import('../../../src/animations/tech-animations.js');
      const animationFn = getAnimationForTech('aws');
      
      expect(animationFn).toBe(createAWSCloud);
    });

    it('should return createAWSCloud for "amazon web services"', async () => {
      const { getAnimationForTech, createAWSCloud } = await import('../../../src/animations/tech-animations.js');
      const animationFn = getAnimationForTech('amazon web services');
      
      expect(animationFn).toBe(createAWSCloud);
    });

    it('should return createMicroservicesNetwork for "microservices"', async () => {
      const { getAnimationForTech, createMicroservicesNetwork } = await import('../../../src/animations/tech-animations.js');
      const animationFn = getAnimationForTech('microservices');
      
      expect(animationFn).toBe(createMicroservicesNetwork);
    });

    it('should return createMicroservicesNetwork for "microservice"', async () => {
      const { getAnimationForTech, createMicroservicesNetwork } = await import('../../../src/animations/tech-animations.js');
      const animationFn = getAnimationForTech('microservice');
      
      expect(animationFn).toBe(createMicroservicesNetwork);
    });

    it('should return createVideoBuffer for "hls"', async () => {
      const { getAnimationForTech, createVideoBuffer } = await import('../../../src/animations/tech-animations.js');
      const animationFn = getAnimationForTech('hls');
      
      expect(animationFn).toBe(createVideoBuffer);
    });

    it('should return createVideoBuffer for "dash"', async () => {
      const { getAnimationForTech, createVideoBuffer } = await import('../../../src/animations/tech-animations.js');
      const animationFn = getAnimationForTech('dash');
      
      expect(animationFn).toBe(createVideoBuffer);
    });

    it('should return createVideoBuffer for "video streaming"', async () => {
      const { getAnimationForTech, createVideoBuffer } = await import('../../../src/animations/tech-animations.js');
      const animationFn = getAnimationForTech('video streaming');
      
      expect(animationFn).toBe(createVideoBuffer);
    });

    it('should return createVideoBuffer for "streaming"', async () => {
      const { getAnimationForTech, createVideoBuffer } = await import('../../../src/animations/tech-animations.js');
      const animationFn = getAnimationForTech('streaming');
      
      expect(animationFn).toBe(createVideoBuffer);
    });

    it('should return createAngularComponentTree for "angular"', async () => {
      const { getAnimationForTech, createAngularComponentTree } = await import('../../../src/animations/tech-animations.js');
      const animationFn = getAnimationForTech('angular');
      
      expect(animationFn).toBe(createAngularComponentTree);
    });

    it('should return createCIPipeline for "jenkins"', async () => {
      const { getAnimationForTech, createCIPipeline } = await import('../../../src/animations/tech-animations.js');
      const animationFn = getAnimationForTech('jenkins');
      
      expect(animationFn).toBe(createCIPipeline);
    });

    it('should return createCIPipeline for "ci/cd"', async () => {
      const { getAnimationForTech, createCIPipeline } = await import('../../../src/animations/tech-animations.js');
      const animationFn = getAnimationForTech('ci/cd');
      
      expect(animationFn).toBe(createCIPipeline);
    });

    it('should return createCIPipeline for "cicd"', async () => {
      const { getAnimationForTech, createCIPipeline } = await import('../../../src/animations/tech-animations.js');
      const animationFn = getAnimationForTech('cicd');
      
      expect(animationFn).toBe(createCIPipeline);
    });

    it('should return createCIPipeline for "ci-cd"', async () => {
      const { getAnimationForTech, createCIPipeline } = await import('../../../src/animations/tech-animations.js');
      const animationFn = getAnimationForTech('ci-cd');
      
      expect(animationFn).toBe(createCIPipeline);
    });

    it('should be case-insensitive for new animations', async () => {
      const { getAnimationForTech, createAWSCloud, createMicroservicesNetwork, createVideoBuffer, createAngularComponentTree, createCIPipeline } = await import('../../../src/animations/tech-animations.js');
      
      expect(getAnimationForTech('AWS')).toBe(createAWSCloud);
      expect(getAnimationForTech('MICROSERVICES')).toBe(createMicroservicesNetwork);
      expect(getAnimationForTech('HLS')).toBe(createVideoBuffer);
      expect(getAnimationForTech('DASH')).toBe(createVideoBuffer);
      expect(getAnimationForTech('Angular')).toBe(createAngularComponentTree);
      expect(getAnimationForTech('JENKINS')).toBe(createCIPipeline);
      expect(getAnimationForTech('CI/CD')).toBe(createCIPipeline);
    });
  });

  describe('applyTechAnimation - Cloud and Infrastructure', () => {
    let container;

    beforeEach(() => {
      container = document.createElement('div');
    });

    it('should apply AWS cloud animation to element', async () => {
      const { applyTechAnimation } = await import('../../../src/animations/tech-animations.js');
      const result = applyTechAnimation(container, 'aws');
      
      expect(result).toBe(true);
      expect(container.querySelector('.aws-cloud-animation')).toBeDefined();
    });

    it('should apply microservices network animation to element', async () => {
      const { applyTechAnimation } = await import('../../../src/animations/tech-animations.js');
      const result = applyTechAnimation(container, 'microservices');
      
      expect(result).toBe(true);
      expect(container.querySelector('.microservices-network-animation')).toBeDefined();
    });

    it('should apply video buffer animation to element', async () => {
      const { applyTechAnimation } = await import('../../../src/animations/tech-animations.js');
      const result = applyTechAnimation(container, 'hls');
      
      expect(result).toBe(true);
      expect(container.querySelector('.video-buffer-animation')).toBeDefined();
    });

    it('should apply Angular tree animation to element', async () => {
      const { applyTechAnimation } = await import('../../../src/animations/tech-animations.js');
      const result = applyTechAnimation(container, 'angular');
      
      expect(result).toBe(true);
      expect(container.querySelector('.angular-tree-animation')).toBeDefined();
    });

    it('should apply CI/CD pipeline animation to element', async () => {
      const { applyTechAnimation } = await import('../../../src/animations/tech-animations.js');
      const result = applyTechAnimation(container, 'jenkins');
      
      expect(result).toBe(true);
      expect(container.querySelector('.cicd-pipeline-animation')).toBeDefined();
    });
  });
});
