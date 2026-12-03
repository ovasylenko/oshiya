// SPDX-License-Identifier: MIT
// SPDX-FileCopyrightText: Copyright 2024 Panther Protocol Foundation

import {ZKProver} from '../src/zk-prover';

import inputs from './data/busTreeScenario_32_steps.proofInput.json';

describe('zk-prover', () => {
    afterAll(async () => {
        // snarkjs caches a worker pool globally; release it after the real proof test.
        await (globalThis as any).curve_bn128?.terminate();
    });
    const zkProver = new ZKProver('canary');

    it('correctly calculates proves on valid data', async () => {
        await zkProver.generateProof(inputs[0]);
    });
});
