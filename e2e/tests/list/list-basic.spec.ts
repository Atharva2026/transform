import {test} from '../../fixtures/test';
import {visualTestStoryModule} from '../../fixtures/utils/testStoryModule';
import * as stories from '../../stories/list/Basic.stories';

test.describe(() => {
    visualTestStoryModule(stories);
});
