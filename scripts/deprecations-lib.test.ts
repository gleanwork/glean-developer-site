import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { Project } from 'fixturify-project';
import { find } from 'openapi-field-finder';
import {
  convertToDeprecationsOutput,
  generateDeprecations,
  type DeprecationsOutput,
  type XGleanRelease,
} from './deprecations-lib';

function specPath(project: Project): string {
  return path.join(project.baseDir, 'spec.yaml');
}

describe('convertToDeprecationsOutput', () => {
  let project: Project;

  beforeEach(async () => {
    project = new Project('test-openapi');
    await project.write();
  });

  afterEach(async () => {
    await project.dispose();
  });

  it('should return empty output for empty results', () => {
    const result = convertToDeprecationsOutput({});

    expect(result.endpoints).toEqual([]);
    expect(result.totalCount).toBe(0);
    expect(result.generatedAt).toBeDefined();
  });

  it('should extract endpoint deprecation', async () => {
    project.files['spec.yaml'] = `
openapi: "3.0.0"
info:
  title: Test API
  version: "1.0.0"
paths:
  /api/v1/legacy:
    post:
      summary: Legacy endpoint
      x-glean-release:
        stage: deprecated
        deprecation:
          message: Use /api/v2/new instead
          introduced: "2025-01-01"
          removal: "2025-07-01"
      responses:
        200:
          description: Success
`;
    await project.write();

    const findResults = await find<XGleanRelease>('x-glean-release', [
      specPath(project),
    ]);
    const result = convertToDeprecationsOutput(findResults);

    expect(result.endpoints).toHaveLength(1);
    expect(result.endpoints[0].method).toBe('POST');
    expect(result.endpoints[0].path).toBe('/api/v1/legacy');
    expect(result.endpoints[0].deprecations).toHaveLength(1);
    expect(result.endpoints[0].deprecations[0]).toMatchObject({
      id: 'POST /api/v1/legacy endpoint',
      type: 'endpoint',
      name: 'POST /api/v1/legacy',
      message: 'Use /api/v2/new instead',
      introduced: '2025-01-01',
      removal: '2025-07-01',
    });
    expect(result.totalCount).toBe(1);
  });

  it('should extract parameter deprecation', async () => {
    project.files['spec.yaml'] = `
openapi: "3.0.0"
info:
  title: Test API
  version: "1.0.0"
paths:
  /api/v1/search:
    get:
      summary: Search
      parameters:
        - name: oldFilter
          in: query
          schema:
            type: string
          x-glean-release:
            stage: deprecated
            deprecation:
              message: Use filter instead
              introduced: "2025-01-01"
              removal: "2025-07-01"
      responses:
        200:
          description: Success
`;
    await project.write();

    const findResults = await find<XGleanRelease>('x-glean-release', [
      specPath(project),
    ]);
    const result = convertToDeprecationsOutput(findResults);

    expect(result.endpoints).toHaveLength(1);
    expect(result.endpoints[0].deprecations).toHaveLength(1);
    expect(result.endpoints[0].deprecations[0]).toMatchObject({
      id: 'GET /api/v1/search parameter parameters.0',
      type: 'parameter',
      name: 'param[0]',
      message: 'Use filter instead',
    });
  });

  it('should extract field deprecation from request body', async () => {
    project.files['spec.yaml'] = `
openapi: "3.0.0"
info:
  title: Test API
  version: "1.0.0"
paths:
  /api/v1/users:
    post:
      summary: Create user
      requestBody:
        content:
          application/json:
            schema:
              type: object
              properties:
                legacyId:
                  type: string
                  x-glean-release:
                    stage: deprecated
                    deprecation:
                      message: Use uuid instead
                      introduced: "2025-01-01"
                      removal: "2025-07-01"
      responses:
        200:
          description: Success
`;
    await project.write();

    const findResults = await find<XGleanRelease>('x-glean-release', [
      specPath(project),
    ]);
    const result = convertToDeprecationsOutput(findResults);

    expect(result.endpoints).toHaveLength(1);
    expect(result.endpoints[0].deprecations).toHaveLength(1);
    expect(result.endpoints[0].deprecations[0]).toMatchObject({
      id: 'POST /api/v1/users field legacyId',
      type: 'field',
      name: 'legacyId',
    });
  });

  it('should extract enum-value deprecation', async () => {
    project.files['spec.yaml'] = `
openapi: "3.0.0"
info:
  title: Test API
  version: "1.0.0"
paths:
  /api/v1/items:
    get:
      summary: List items
      parameters:
        - name: sortOrder
          in: query
          schema:
            type: string
            enum: [ASC, DESC, LEGACY_DEFAULT]
            x-glean-release:
              - stage: deprecated
                enum-value: LEGACY_DEFAULT
                deprecation:
                  message: Use ASC or DESC
                  introduced: "2025-01-01"
                  removal: "2025-07-01"
      responses:
        200:
          description: Success
`;
    await project.write();

    const findResults = await find<XGleanRelease>('x-glean-release', [
      specPath(project),
    ]);
    const result = convertToDeprecationsOutput(findResults);

    expect(result.endpoints).toHaveLength(1);
    expect(result.endpoints[0].deprecations).toHaveLength(1);
    expect(result.endpoints[0].deprecations[0]).toMatchObject({
      id: 'GET /api/v1/items enum-value parameters.0.schema LEGACY_DEFAULT',
      type: 'enum-value',
      name: 'param[0]',
      enumValue: 'LEGACY_DEFAULT',
      message: 'Use ASC or DESC',
    });
  });

  it('should extract the object-form deprecation of an enum property', async () => {
    project.files['spec.yaml'] = `
openapi: "3.0.0"
info:
  title: Test API
  version: "1.0.0"
paths:
  /api/v1/users:
    post:
      summary: Create user
      requestBody:
        content:
          application/json:
            schema:
              type: object
              properties:
                userType:
                  type: string
                  enum: [internal, external, legacy]
                  x-glean-release:
                    stage: deprecated
                    deprecation:
                      message: Use status instead
                      introduced: "2025-01-01"
                      removal: "2025-07-01"
      responses:
        200:
          description: Success
`;
    await project.write();

    const findResults = await find<XGleanRelease>('x-glean-release', [
      specPath(project),
    ]);
    const result = convertToDeprecationsOutput(findResults);

    expect(result.endpoints).toHaveLength(1);
    expect(result.endpoints[0].deprecations).toHaveLength(1);
    expect(result.endpoints[0].deprecations[0]).toMatchObject({
      id: 'POST /api/v1/users field userType',
      type: 'field',
      name: 'userType',
    });
  });

  it('should include docs when present', async () => {
    project.files['spec.yaml'] = `
openapi: "3.0.0"
info:
  title: Test API
  version: "1.0.0"
paths:
  /api/v1/legacy:
    get:
      summary: Legacy endpoint
      x-glean-release:
        stage: deprecated
        docs: https://docs.example.com/migration
        deprecation:
          message: Deprecated
          introduced: "2025-01-01"
          removal: "2025-07-01"
      responses:
        200:
          description: Success
`;
    await project.write();

    const findResults = await find<XGleanRelease>('x-glean-release', [
      specPath(project),
    ]);
    const result = convertToDeprecationsOutput(findResults);

    expect(result.endpoints[0].deprecations[0].docs).toBe(
      'https://docs.example.com/migration',
    );
  });

  it('should handle multiple endpoints with deprecations', async () => {
    project.files['spec.yaml'] = `
openapi: "3.0.0"
info:
  title: Test API
  version: "1.0.0"
paths:
  /api/v1/resource:
    get:
      summary: Get resource
      x-glean-release:
        stage: deprecated
        deprecation:
          message: GET deprecated
          introduced: "2025-01-01"
          removal: "2025-07-01"
      responses:
        200:
          description: Success
    post:
      summary: Create resource
      x-glean-release:
        stage: deprecated
        deprecation:
          message: POST deprecated
          introduced: "2025-01-01"
          removal: "2025-07-01"
      responses:
        200:
          description: Success
`;
    await project.write();

    const findResults = await find<XGleanRelease>('x-glean-release', [
      specPath(project),
    ]);
    const result = convertToDeprecationsOutput(findResults);

    expect(result.endpoints).toHaveLength(2);
    expect(result.endpoints.map((e) => e.method).sort()).toEqual([
      'GET',
      'POST',
    ]);
    expect(result.totalCount).toBe(2);
  });

  it('should sort endpoints by path then method', async () => {
    project.files['spec.yaml'] = `
openapi: "3.0.0"
info:
  title: Test API
  version: "1.0.0"
paths:
  /z-path:
    get:
      x-glean-release:
        stage: deprecated
        deprecation:
          message: deprecated
          introduced: "2025-01-01"
          removal: "2025-07-01"
      responses:
        200:
          description: Success
  /a-path:
    post:
      x-glean-release:
        stage: deprecated
        deprecation:
          message: deprecated
          introduced: "2025-01-01"
          removal: "2025-07-01"
      responses:
        200:
          description: Success
    get:
      x-glean-release:
        stage: deprecated
        deprecation:
          message: deprecated
          introduced: "2025-01-01"
          removal: "2025-07-01"
      responses:
        200:
          description: Success
`;
    await project.write();

    const findResults = await find<XGleanRelease>('x-glean-release', [
      specPath(project),
    ]);
    const result = convertToDeprecationsOutput(findResults);

    expect(result.endpoints).toHaveLength(3);
    expect(result.endpoints[0]).toMatchObject({
      path: '/a-path',
      method: 'GET',
    });
    expect(result.endpoints[1]).toMatchObject({
      path: '/a-path',
      method: 'POST',
    });
    expect(result.endpoints[2]).toMatchObject({
      path: '/z-path',
      method: 'GET',
    });
  });

  it('keeps x-glean-release deprecations of same-named fields under different parents', async () => {
    project.files['spec.yaml'] = `
openapi: "3.0.0"
info:
  title: Test API
  version: "1.0.0"
paths:
  /api/v1/policies:
    get:
      responses:
        200:
          description: Success
          content:
            application/json:
              schema:
                type: object
                properties:
                  config:
                    type: object
                    properties:
                      sensitiveInfoTypes:
                        type: array
                        items: { type: string }
                        x-glean-release:
                          stage: deprecated
                          deprecation:
                            message: Use customSensitiveExpressions instead
                            introduced: "2026-02-05"
                            removal: "2027-01-15"
                      options:
                        type: object
                        properties:
                          sensitiveInfoTypes:
                            type: array
                            items: { type: string }
                            x-glean-release:
                              stage: deprecated
                              deprecation:
                                message: Use sensitiveContentOptions instead
                                introduced: "2026-02-05"
                                removal: "2027-01-15"
`;
    await project.write();

    const result = convertToDeprecationsOutput(
      await find<XGleanRelease>('x-glean-release', [specPath(project)]),
    );

    expect(
      result.endpoints[0].deprecations.map(({ id, name, message }) => ({
        id,
        name,
        message,
      })),
    ).toEqual([
      {
        id: 'GET /api/v1/policies field config.sensitiveInfoTypes',
        name: 'sensitiveInfoTypes',
        message: 'Use customSensitiveExpressions instead',
      },
      {
        id: 'GET /api/v1/policies field config.options.sensitiveInfoTypes',
        name: 'sensitiveInfoTypes',
        message: 'Use sensitiveContentOptions instead',
      },
    ]);
  });

  it('lists an x-glean-release field once when the request and the response share its schema', async () => {
    project.files['spec.yaml'] = `
openapi: "3.0.0"
info:
  title: Test API
  version: "1.0.0"
paths:
  /api/v1/policies:
    post:
      requestBody:
        content:
          application/json:
            schema:
              $ref: "#/components/schemas/Policy"
      responses:
        200:
          description: Success
          content:
            application/json:
              schema:
                $ref: "#/components/schemas/Policy"
components:
  schemas:
    Policy:
      type: object
      properties:
        legacyName:
          type: string
          x-glean-release:
            stage: deprecated
            deprecation:
              message: Use name instead
              introduced: "2026-02-05"
              removal: "2027-01-15"
`;
    await project.write();

    const result = convertToDeprecationsOutput(
      await find<XGleanRelease>('x-glean-release', [specPath(project)]),
    );

    expect(result.endpoints[0].deprecations).toEqual([
      expect.objectContaining({
        id: 'POST /api/v1/policies field legacyName',
        name: 'legacyName',
      }),
    ]);
  });

  it('ignores the old x-glean-deprecated annotation', async () => {
    project.files['spec.yaml'] = `
openapi: "3.0.0"
info:
  title: Test API
  version: "1.0.0"
paths:
  /api/v1/legacy:
    post:
      x-glean-deprecated:
        id: legacy-endpoint
        message: Use /api/v2/new instead
        introduced: "2025-01-01"
        removal: "2025-07-01"
      responses:
        200:
          description: Success
`;
    await project.write();

    const outputPath = path.join(project.baseDir, 'deprecations.json');
    await generateDeprecations([specPath(project)], outputPath);
    const output: DeprecationsOutput = JSON.parse(
      fs.readFileSync(outputPath, 'utf8'),
    );

    expect(output.endpoints).toEqual([]);
    expect(output.totalCount).toBe(0);
  });

  it('should extract every enum-value deprecation in the list form', async () => {
    project.files['spec.yaml'] = `
openapi: "3.0.0"
info:
  title: Test API
  version: "1.0.0"
paths:
  /api/v1/users:
    post:
      requestBody:
        content:
          application/json:
            schema:
              type: object
              properties:
                userType:
                  type: string
                  enum: [internal, external, legacy, deprecated_status]
                  x-glean-release:
                    - stage: deprecated
                      enum-value: legacy
                      deprecation:
                        message: Use internal or external
                        introduced: "2025-01-01"
                        removal: "2025-07-01"
                    - stage: deprecated
                      deprecation:
                        enum-value: deprecated_status
                        message: Use active or inactive
                        introduced: "2025-01-01"
                        removal: "2025-07-01"
      responses:
        200:
          description: Success
`;
    await project.write();

    const findResults = await find<XGleanRelease>('x-glean-release', [
      specPath(project),
    ]);
    const result = convertToDeprecationsOutput(findResults);

    expect(result.endpoints).toHaveLength(1);
    expect(
      result.endpoints[0].deprecations.map(({ type, name, enumValue }) => ({
        type,
        name,
        enumValue,
      })),
    ).toEqual([
      { type: 'enum-value', name: 'userType', enumValue: 'legacy' },
      { type: 'enum-value', name: 'userType', enumValue: 'deprecated_status' },
    ]);
  });

  it('should ignore non-paths deprecations', () => {
    const result = convertToDeprecationsOutput({
      'components.schemas.User.x-glean-release': {
        stage: 'deprecated',
        deprecation: {
          message: 'Schema deprecated',
          introduced: '2025-01-01',
          removal: '2025-07-01',
        },
      },
    });

    expect(result.endpoints).toHaveLength(0);
    expect(result.totalCount).toBe(0);
  });

  describe('extraEndpoints', () => {
    it('should include extra endpoints in output', () => {
      const extraEndpoints = [
        {
          method: 'GET',
          path: '/test/extra',
          deprecations: [
            {
              id: 'extra-dep',
              type: 'endpoint' as const,
              name: 'GET /test/extra',
              message: 'Extra deprecation for testing',
              introduced: '2025-01-01',
              removal: '2025-07-01',
            },
          ],
        },
      ];

      const result = convertToDeprecationsOutput({}, extraEndpoints);

      expect(result.endpoints).toHaveLength(1);
      expect(result.endpoints[0].path).toBe('/test/extra');
      expect(result.endpoints[0].deprecations[0].id).toBe('extra-dep');
      expect(result.totalCount).toBe(1);
    });

    it('should merge extra endpoints with found deprecations', async () => {
      project.files['spec.yaml'] = `
openapi: "3.0.0"
info:
  title: Test API
  version: "1.0.0"
paths:
  /api/v1/users:
    get:
      x-glean-release:
        stage: deprecated
        deprecation:
          message: Found deprecation
          introduced: "2025-01-01"
          removal: "2025-07-01"
      responses:
        200:
          description: Success
`;
      await project.write();

      const extraEndpoints = [
        {
          method: 'POST',
          path: '/api/v1/extra',
          deprecations: [
            {
              id: 'extra-dep',
              type: 'endpoint' as const,
              name: 'POST /api/v1/extra',
              message: 'Extra deprecation',
              introduced: '2025-01-01',
              removal: '2025-07-01',
            },
          ],
        },
      ];

      const findResults = await find<XGleanRelease>('x-glean-release', [
        specPath(project),
      ]);
      const result = convertToDeprecationsOutput(findResults, extraEndpoints);

      expect(result.endpoints).toHaveLength(2);
      expect(result.endpoints.map((e) => e.path).sort()).toEqual([
        '/api/v1/extra',
        '/api/v1/users',
      ]);
      expect(result.totalCount).toBe(2);
    });

    it('should merge deprecations when extra endpoint matches found endpoint', async () => {
      project.files['spec.yaml'] = `
openapi: "3.0.0"
info:
  title: Test API
  version: "1.0.0"
paths:
  /api/v1/users:
    get:
      x-glean-release:
        stage: deprecated
        deprecation:
          message: Found deprecation
          introduced: "2025-01-01"
          removal: "2025-07-01"
      responses:
        200:
          description: Success
`;
      await project.write();

      const extraEndpoints = [
        {
          method: 'GET',
          path: '/api/v1/users',
          deprecations: [
            {
              id: 'extra-dep',
              type: 'parameter' as const,
              name: 'testParam',
              message: 'Extra param deprecation',
              introduced: '2025-01-01',
              removal: '2025-07-01',
            },
          ],
        },
      ];

      const findResults = await find<XGleanRelease>('x-glean-release', [
        specPath(project),
      ]);
      const result = convertToDeprecationsOutput(findResults, extraEndpoints);

      expect(result.endpoints).toHaveLength(1);
      expect(result.endpoints[0].deprecations).toHaveLength(2);
      expect(result.endpoints[0].deprecations.map((d) => d.id).sort()).toEqual([
        'GET /api/v1/users endpoint',
        'extra-dep',
      ]);
      expect(result.totalCount).toBe(2);
    });

    it('should deduplicate when extra endpoint has same id as found', async () => {
      project.files['spec.yaml'] = `
openapi: "3.0.0"
info:
  title: Test API
  version: "1.0.0"
paths:
  /api/v1/users:
    get:
      x-glean-release:
        stage: deprecated
        deprecation:
          message: Found deprecation
          introduced: "2025-01-01"
          removal: "2025-07-01"
      responses:
        200:
          description: Success
`;
      await project.write();

      const extraEndpoints = [
        {
          method: 'GET',
          path: '/api/v1/users',
          deprecations: [
            {
              id: 'GET /api/v1/users endpoint',
              type: 'endpoint' as const,
              name: 'GET /api/v1/users',
              message: 'Extra with same id',
              introduced: '2025-01-01',
              removal: '2025-07-01',
            },
          ],
        },
      ];

      const findResults = await find<XGleanRelease>('x-glean-release', [
        specPath(project),
      ]);
      const result = convertToDeprecationsOutput(findResults, extraEndpoints);

      expect(result.endpoints).toHaveLength(1);
      // Should deduplicate - only one deprecation with id 'GET /api/v1/users endpoint'
      expect(result.endpoints[0].deprecations).toHaveLength(1);
      expect(result.totalCount).toBe(1);
    });
  });
});
