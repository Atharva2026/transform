import {expect, test} from '../../fixtures/test';
import * as stories from '../../stories/list/NoListReset.stories';

// Test titles intentionally match the ones produced by `visualTestStoryModule`
// to keep the existing screenshot snapshot names unchanged.
const {default: meta, OrderedNestedNoHier, OrderedNestedNoHierGlobal} = stories;

test.describe(`CSF File: ${meta.title}`, () => {
    test.describe(() => {
        test.use({metaTitle: meta.title, storyName: 'OrderedNestedNoHier'});

        test(`Story: ${OrderedNestedNoHier.name}`, async ({yfmRoot}) => {
            await expect(yfmRoot).toHaveScreenshot();
        });
    });

    test.describe(() => {
        test.use({metaTitle: meta.title, storyName: 'OrderedNestedNoHierGlobal'});

        test(`Story: ${OrderedNestedNoHierGlobal.name}`, async ({yfmRoot}) => {
            await expect(yfmRoot).toHaveScreenshot();
        });
    });
});
