import {EventScanner} from '../src/event-scanner';

jest.mock('../src/contracts', () => ({
    initializeReadOnlyBusContract: jest.fn(() => ({
        filters: {UtxoBusQueued: jest.fn(), BusBatchOnboarded: jest.fn()},
    })),
}));
jest.mock('../src/subgraph', () => ({Subgraph: jest.fn()}));

it('scans each inclusive block exactly once, including a one-block tail and later cycles', async () => {
    const scanner = new EventScanner(
        'http://example.test',
        'contract',
        'http://example.test',
        10,
        {} as any,
        jest.fn(),
        3,
    );
    const internals = scanner as any;
    internals.contract = {
        provider: {getBlockNumber: jest.fn().mockResolvedValue(16)},
    };
    internals.scanBlockRangeAndSave = jest.fn().mockResolvedValue(undefined);
    await internals.scanChain();
    expect(internals.scanBlockRangeAndSave.mock.calls).toEqual([
        [10, 12],
        [13, 15],
        [16, 16],
    ]);
    await internals.scanChain();
    expect(internals.scanBlockRangeAndSave).toHaveBeenCalledTimes(3);
    internals.contract.provider.getBlockNumber.mockResolvedValue(17);
    await internals.scanChain();
    expect(internals.scanBlockRangeAndSave.mock.calls[3]).toEqual([17, 17]);
});
