# Generative view synthesis explainer: tracker

[Plan](../plans/gen-nlos-explainer.md)

Current state: revision requested 2026-11-20; see the newest standing
directions and status below. Done in the working tree: notes (light video,
hardware, contribution, NLOS volume, relays, baselines), slide 3 shows the
reference photo first, the limitation is removed from the summary, the
processing image is labeled "Steady-state image". Open: longer pauses, pause after generation, NLOS reconstruction pacing, quantitative results, a better outlook render. Audio is not regenerated.

The lidar slide centers the photon-count plot beside the 3D scene; on its
final scanning step, the video of propagating light replaces the plot. Its first step shows the scene alone;
the plot appears with the measurement. The four slide captures have no
errors or warnings.

The 2026-11-20 review found the paper locally and expanded the reconstruction
explanation and comparison notes from its method section. Section cards now
hold longer. Capture succeeded: 46 frames, no errors, five hardware warnings.
Audio is stale; timing with regenerated narration remains unverified.

Pulled through 63865de and reconciled related-work content with the local
contribution panel. The updated related-work video and poster were found in
the bucket and copied locally; the older pair is parked under assets/parked/.

Slide 16 runtimes are from the paper figure `fig/nlos_comparison4.pdf`:
simulated room 163, 70.7, 1,410 s; Stanford f-k 115, 373, 1,675 s
(ours, CC-SOCR, 3D-GTR). The slide media script matches its volumes to
those figure panels.

The summary outlook now has a draft illustrative scan over a generated,
person-free, heavily cluttered bedroom image based on the user reference. The drawing is
schematic, not captured transport or recovered scene geometry. Its asset
remains local in `public/`; no bucket upload has been requested.

Merged collaborator commit 7fc3a0e: its larger related-work tiles and
limitation data are retained, with the centered contribution panel and
near-black background preserved as requested.

Resume from the newest entry below.

## Standing directions

Every direction of the user for this work, quoted, newest first. General
slide rules are in [slide style](../style/slides.md) and
[slide review](../style/slide-review.md).

2026-12-04:

- "Can you put the assets in data/gen-nlos in the project dropbox folder?
  So that someone else has access to the assets that were referenced when
  creating the presentation?"

- "Can you export my chat history to explainer references as well? In a
  text file", then "All the prompts that I wrote", then "Can you just make
  it the prompts for gen nlos explainer?"

- "Can you also make sure the research-presentation-template folder in the
  "video" subfolder of tcig-transient-nvs contains the assets needed to
  run it?", "Also make sure that that research-presentation-template
  folder there is up to date", and "You can also put the previous
  "explainer asssets" folder under here? Under data/gen-nlos"

- "I don't see the assets uploaded", then "You have not uploaded
  presentations\gen-nlos-explainer\assets"

- "Can you try to host the presentation from the dropbox folder? it should
  be able to run now", then "Seeing a white screen"

- "Yes that's fine", in answer to: "Should the framework let the cache
  location be set from the environment, so `npm run dev` works from a
  synced folder? It is a small change on `main`."

2026-11-20 (Victor):

- "lets push"

- "indirect is too weak. and direct make it oriented outwards from the lidar not 360"

- "make indirect light less circular and be lower in intensity. make sure the yellow/orange be the same as the font color"

- "make the house even more cluttered. instead of individual rays, lets spoof light propagating thorught scene kinda like the videos of light propagation over this scene"

- "can we rotate the robot a bit more and make the room more cluttered?"

- "can you dream up some cool animation similar to slide 7 section 4 that takes in an image like the following. where the lidar system is mounted in the robot and can do scans with indirect and direct light illuminating the scene?" (attached robot in a bedroom)

- "for slide 16, can you add the runtimes for each reconstruction method?"

- "slide 15. slow down the animations a bit."

- "for slide 15. fade out sections that are not being animated. only bring it up when the script starts talking about it or the animation starts"

- "slide 14 lets take out the blue font color fo rthe top labels. just use white"

- "make these a little bit smaller in font size" (the NLOS relay limitations and advantages).

- "slide 14. add red font limitations below planar relay wall (requires unifrom sampling grid, planar relay surface)

green font + under visible surface as relays. operates without unifrom samples and permits arbitrary relay geometry"

- "lets make all the heading text blue. also make al the encoder rectangles white."

- "for section 14. i don't like the line. can we just change each header to a different color and make it left justified?"

- "get rid of th eline. and make sure the content in the left box fills the entire box. minimize "whitespace""

- "slide 12. put the inputs label with the line sideways to the left of the left box? can you make it fit?"

- "add a similar line to section headers in slide 14"

- "make the white line not so wide. looks kinda ugly rn"

- "inputs is hard to distinguish from steady-state image. maybe add a white line to separate. also video of propagating light is kinda too tight to the above image. lets give it more space"

- "i also want a label that notes these as the inputs"

- "for slide 12, lets put direct and indirect light on the same height. lets fill up the rest of the left box by increasing the image"
- "in the left box for 12-14. lets have everything centered. rather than left justfied?"

- "for indirect light, lets make the font match the color of the illustrated indirect light"

- "for slide 12-14, make the title a bit larger in font. so its clear its a title and section headers?"

- "can you add my collaborators edits to the related works section?"

- "pull again it seems my collaborator made som edits"
- "in slides 12-14 i want to refactor the title slide into a method overview going 1. processing th ecapture, 2. condiitoning videos, 3. video generation. as kinda steps to the method and how we generate. fade to black steps that are not relevant to the current slide."

- "move the central box up a little. fade * our reimplementaiton and lindell to black as well"

- "ok it is a bit busy,. lets instead for this step3, fade out the rest to near black and then put a central panel for "ours: generative...." and the five. + underneath."

- "slide 10 step 3,  want to say the + of our method with the green font under ours: generative view synstehsis from propagating light. say +Photorealistic Faithful hidden geometry +arbitrary relay geometry + multi object + feedforward."

- "in step 3. lets not accumulate these. just show one at a time" (the photon-count traces).

- "when this "Scanning the laser across the scene yields the video of propagating light. Every visible surface serves as a relay for the hidden scene." step 4 happens. replace hte photon counts back to the video of propagataing light description."

- "for slide 7, want to update so it starts with the. lets get rid of the video fo propagating light window and move up photon counts window to the center. this way there is less things going on"

- "some of this work was already done by claude. check it and see if you can do antyhing better"

- "cant tell its hallucinated because no reference image yet. put the reference image to begin with."
- "explain how video of propagating light. unpack it using an ultrafast imaging systems similar to lidar to capture this"
- "pauses need to be longer between sequences"
- "lidar capture -> only need the 1d illustration and 3d diagram (don’t need video of propagating light). can only look at one thing at once. might need to extend this sequence."
- "hardware prototype. using this setup we capture both video of propagating llight and a steadystate rgb image"
- "related work. have something that addresses all limitations in ... our approahes leverage light and gvs for generative view synthesis"
- "processing the capture ... voice says three parts. have the three stages visible on the top in text or smth. emphasize the existing one. ... label left panel as inputs (should be steady-state image) ... we construct nlos volume where pixel color reflects amount of light reflected from hidden object at a give point in space (make it clear what the nlos volume is)"
- "vidoe generation ... need a pause after"
- "nlos reconstruction ... require uniform sampling grid + planar relay surface (limitations) ... operates without uniform samples + permits arbitrary relay geometry (we so cool). ... fade each individual section one at a time. ... moves over it way too fast. need more explanation"
- "reconstruction with nonplanar relays ... comment on why it sbetter ... add runtimes. ... ideally some quantitative results"
- "captured scenes: comparison ... explain the baselines."
- "last page ... indirect light conveys limited information? ... kill it ... outlook have a more cool render"
- "if you don't understand how to do so, then dont do it"; "i pulled for you".

Status: the pulled checkout is at af95b79. Draft notes revised for light
capture, the hardware outputs, the contribution, the NLOS volume, relay
assumptions, and HOLI. Audio has not been regenerated or synchronized.
The local capture command fails with EPERM when binding to 127.0.0.1;
rendering changes, timing, and the remaining requests are open. Find
verified runtime and quantitative sources before adding numbers.

2026-11-20 (Dongyu):

- "我要吧 那一页里面phasor fields holi 和gen 3C lyra 的结果换成他们现在论文里面自己展示的结果 你先找素材 先找phasor field 和HoLi的";
  "论文里面的都是图片 最好能展示视频 就先fk那个结果一样"; "holi的视频我下载好了 我觉得你就从里面截取一点代呢就是这个结果展示部分这个在旋转".
  Related work's tiles show each paper's own results, as video. Phasor
  fields: the paper's office scene, reconstructed from its released code
  and data (`media/fast-rsd-office.py`), turning like the f-k tile.
  HOLI-1-to-3: the Pikachu of its supplementary video's comparison, one
  full turn per loop; no longer our reimplementation, so no asterisk and no
  box. "TV wall + town": GEN3C shows its project page's wall of
  televisions, Lyra 2 its medieval town; with no reimplementation left,
  the slide drops its "* our reimplementation" note. The f-k tile of the
  current `methods.mp4` was cut from the previous file while its Dropbox
  clip is online-only; rebuild with `media/related-work.py` once it is
  local. The credit line now wraps only between credits (`core/`, to land
  on `main` too).
- "我觉得上面已经引用过了是不是这边这个右下角不需要再引用了？ 这样中间部分的排版也许可以再松些啥的":
  the related-work slide no longer carries a credit line (each tile names
  its paper); tiles are 180 px, with more room between tiles, columns, and
  the limitation lists. "能怎么体现一下我们address these limitation 呢";
  "旁白不用管 你试试方案一我看看？": on the contribution step the red
  limitations turn green with a check. The narration is left as it is.
- "不需要家那个横线划掉那个效果"; "还是有点奇怪哈 就是现在这些文字是缺点 但是我们打了对勾 变沉了绿色 你改一下文字吧";
  "Room-scale scenes 改成复杂场景": no strike-through; on the contribution
  step each limitation turns into its positive counterpart, in green with a
  check (cross-fading in one grid cell, so the columns keep their width):
  Photorealistic; Nonplanar relays; No per-scene optimization; Complex
  scenes; Grounded in measured light. "复杂场景" is worded "Complex scenes"
  to match the deck's language. The narration is left as it is.

- "你帮我把这个push 到github吧 commit短一点"; "commit用英文啊".
  Commit and push the current explainer changes on `gen-nlos-explainer`
  with the short English message `Update explainer video`. Exported media
  remain local, following the repository asset rules.

2026-11-19, night (collaborator, second Mac):

- Narration (`assets/narration/v5-kokoro-heart`, Kokoro on this Mac's CPU):
  "能把语音也做一下吗 台词在原来的基础上稍微调整就可以 关键是对应上我们现在的动画节奏".
  Notes changed: related work (all three, to its new layout), conditioning
  and NLOS reconstruction step 1 (shorter). Transcription: WER 3.4%, every
  difference a spelling variant. Then, of the first narrated video:
  "第4页的时候 左边的视频还没有播放完 右边动画就开始了 ... 要么就是把左边视频快点
  在你讲之前正好播放完", "video generation 那个网络框架那边讲的比动画慢 这边要匹配一下速度",
  "NLOS reconstruction 这边的动画和讲解也没有匹配好", "reconstruction with
  nonplanar relay那边 不需要念那两个方法名字了 就说比现有方法好就可以停了",
  "过渡 比如related work method 这些停留时间可以短一点". Done, from word
  timestamps of the audio (faster-whisper): the light video plays each
  step's part once over its narration (rates 2.0, 2.1, 0.57); the
  generation cues sit at the words naming each part (encoder 2.3 s ...
  output 12.5 s; hold 15 s); the NLOS reconstruction TIMELINE follows its
  words (step 1 adds "each scan point records indirect light over time"
  for the measurements; holds 15.6 and 11.6 s); the comparison note no
  longer names CC-SOCR and 3D-GTR; section cards hold 1.2 s
  (`silentHold`), the end card 3 s.

- Of slide 21 (simulated scenes), with the paper figure's crop of the
  second room: "下面那个也需要框一下". Done: every panel of the second row
  has a box on the hidden tables and cabinets (x 0.22, y 0.4, 0.56 by
  0.45, read from the held final view at 2.5 s), timed as the first
  row's (1.9 to 3.95 s).

- Of slide 14 (video generation): "这一页的排版挺丑的 有很多空的地方 一个每个block上面也都没有名字",
  "里面的箭头还歪歪扭扭的", then "都改吧 箭头用圆角折线". Done: the three
  stage panels are titled (`generation.stages`: Encoding, Denoising,
  Decoding) at the stream captions' height; the encoders' arrows to the
  token rows are rounded elbows (`elbow`), the middle one straight now
  that the middle row is level with its encoder; tokens 16 px (was 14),
  encoders larger, the transformer 340 px tall (was 260); panel widths
  250 / 200 / 518 (were 285 / 156 / 527). The area's width bounds the
  output video (276 px, was 284). Stage titles are new wording, to confirm.
  Then: "是不是可以把transformer那个block框进去target tokens 最后一个框就是decoder和结果".
  Done: the Denoising panel holds the transformer and the target tokens
  (438, 332 wide); the Decoding panel, shown at the decoder's cue, holds
  the decoder and the video (782, 386 wide); the video is 290 px.
  Then "标题可以居中": the stage titles are centered in their panels.
  Then: "denoising 那部分开始太空了 要不要把target tokens 变成竖着的 腾出一些空间
  然后encoder那边是不是也可以上个对应的颜色还有箭头那些". Done: the target
  tokens stand in a column beside the transformer (Denoising panel 294
  wide, was 332); the Decoding panel is 424 wide and the video 330 px
  (was 290); each stream's encoder outline and arrows take its token
  color (white, orange, green).
  Then: "第一列太窄了 上面应该写一个input 你可以把最后那一列窄一点 第一列宽一些".
  Done: the stream tiles' panel is 200 wide (was 164), the tiles centered
  in it and 134 px (was 140: the stitched file fixes their spacing, and
  the title row takes the height); "Input" (`generation.input`) is its
  title, level with the stages'; the diagram moved 36 px right, the
  Decoding panel is 388 wide and the video 294 px. The conditioning slide
  shares the column (wider, tiles lower, no title).

- Of slide 10 (related work): "讲左边的时候右边尽量暗一点 讲右边的时候左边暗一点
  现在暗度不够". Done: the group out of the spotlight is at 0.2
  (`DIMMED`, was 0.55); on the contribution step every group is at 0.45
  (`CONTEXT`), so the related work stays legible behind the line. Asked
  how the slide could stand out more: proposals given, not built.
- Then: "左边是Nlos imaging 里面分成conventional 和generative NLOS 各自下面都多放几个参考文献
  然后把优点缺点写一下 conventional优点就是NLOS重建准确 缺点是not photorealistic
  大部分针对planar relay 然后generative NLOS就是photorealistic 缺点是per-scene opti和single
  obj 然后右边generative 也是写到一起 然后ours 写一下然后优缺点就用红绿色标记 试试这个".
  Built: the relatedWork layout now takes columns per group (tiles,
  references, pros, cons) and a contribution panel; the tiles are canvases
  drawn from the one methods video (`tileSize`, `tileLefts`), so the video
  is unchanged. References are the paper's citations (2_related.tex,
  main.bib). The generative-NLOS limitations are HOLI-1-to-3's, as the
  user worded them; Su et al. and Cui et al. are diffusion NLOS methods,
  not view synthesis.
- Then: "下面ours还是别写了文字太多 太难看了 然后三个里面的绿色都对齐 generative NLOS
  和conventional NLOS 写全 然后generative NLOS block太宽了 可以窄一点 优缺点和上面可以间隔开一点
  然后下面ours：就写那一句话就可以". Done: the contribution is its one
  line, without strengths; the columns are "Conventional NLOS" and
  "Generative NLOS"; the references wrap to their column without widening
  it and take three lines' height, so the green lines start level in all
  three columns; 22 px above the strengths (was 10).
- Then: "ours 那个框绿色框很丑 要不去掉outline 就和上面那种block背景一样？". Done:
  no outline; the contribution sits on the groups' panel shade. Then
  "颜色换成白色吧 字体": its line is white (an exception to "ours" in
  green, on this slide only).
- Then: "那个绿色字和前面那个空间可以再缩小一点点 然后讲左边的时候右边暗的程度可以再暗一些
  反过来左边暗的时候也一样 然后那个文献引用还是就引用对应的那一篇就行了". Done:
  14 px above the strengths (was 22); the group out of the spotlight at
  0.08 (was 0.2); the reference lists are gone, and each tile names its
  own paper under the method (Lindell et al. 2019, Liu et al. 2020, Shen
  et al. 2025, Ren et al. 2025, Shen et al. 2026).

- Of slide 8 (hardware prototype): "这几个线可以稍微斜着一点吗现在有点丑
  还需要标记一个beam splitter 然后在一个动画应该是把这些标志收起来
  然后展示propagating light video，和RGB 现在只展示了RGB". Done: labels
  take `labelY`, so each line runs at a slant from its label to its part;
  "Beam splitter" marks the cage cube between the detector's lens and the
  laser (x 0.6, y 0.36; to confirm), shown with the detector at step 3;
  at step 4 the labels fade, the photo moves left, and the insets (now
  `insets.items`) show the light video (`light-video`'s, copied to
  `public/slides/hardware/`, not yet in the bucket) and the steady-state
  image side by side. Step 4's note still names only the RGB image.
- Then: "那个文字可以离图片上那个点再近一些 尤其beams 和mirrors 还有laser
  稍微近一些 然后是一个一个的出 从laser 到mirror 到SPAD 然后出那个video和RGB的时候
  这两个能不能再大一点". Done: labels take `labelX`, so each sits just
  beside its part; one label per step (laser, mirrors, detector, beam
  splitter: five steps now, a hold added in `recording.json`); the
  insets are 340 px with the photo shrunk to 0.7 (`photoScale`); then
  "左边这个硬件图缩的有点太小了 可以再大点": photo at 0.85, insets 330 px,
  overlapping the photo's black margin by 30 px (`insets.gap`). The RGB
  note moved to `notes-4.md`; `notes-3.md` is the beam splitter's ("A
  beam splitter separates the returning light from the outgoing
  pulse."). Of that sentence: "就用你那句吧 但后面不需要更新旁白": kept,
  and the later notes stay as they are (step 5's names only the RGB
  image).

- Of slide 7 (lidar capture), step 3: the relay wall keeps the three
  points and the plot keeps the three curves, so "上面那个video那边也应该把三个点都保留一下",
  then "只是说可能过去的会灰度一些 就像左下角的曲线一样". Done: the
  video's ring is one per measured point (`video.markers` in
  `timeline.js`); the point being measured is marked in full, earlier
  points stay marked at the earlier traces' level (`EARLIER_LEVEL`), and
  all fade with the wall's spots when the scan starts.
- Of slide 7, step 4: "左边的video重新播放了整个传播过程 右边只是高亮了一些扫描点
  能不能呢个在右边也把这个光传播过程播一遍 只是不要那么亮 光弱一些
  扫描点和扫描点的高亮也保留". Done: while the scanned video plays,
  its light is drawn on the scene's surfaces (`VIEW_LIGHT` in
  `lidarRender.js`, `sceneLight` in `timeline.js`): each surface finds
  its pixel in the video from the mirrors (`VIEW_PROJECTION`) and is lit
  only where the lidar sees it (each pixel's distance from the mirrors);
  direct light added at 1.4, indirect light tinting fully toward an amber
  at 1.5 times its color (`SCENE_LIGHT` in `lidarRender.js`, applied in
  the shader so the 8-bit light texture does not clip); first 0.45 and
  0.7, then "那个光可以再亮一些" (0.8 and 0.95), then "能再亮一些吗".
  The scan dots and their highlights are unchanged.

2026-11-19, evening (on a new machine, a Mac):

- "there is way too many of that ugly pitcher in all of the scenes. make
  the tabletop digital twins more diverse if possible". Done: the speckled
  jug is in no tabletop clip now; chef, lamp, bouquet, lavender, teapot,
  from four layouts. Every orchid, fan, and cookiebox variant shows the
  jug or a "CVPR" wall sign, so the bouquet (in the training set, not in
  the user's list) stands in for them.
- Of slide 18 (training data): "i want to add more than just one
  tabletop digital twin (also want to remove the current one.
  /Users/vhchu/Downloads/dual_relay_v2_turn90_download/scenes has a bunch
  of training scenes. pick an equal amount of table top and infinigen
  rooms. not sure how many you want to have in each section, but include
  chef, lamp, orchid, fan, cookiebox, pitcher, lavender, teapot in
  thatorder. might need to have section outlines like in slide 13", then
  "dont need to include all 8. just pick a reaosnable number. pick what
  looks nice". Done: two rows of five, each on a panel (panels `groups`):
  tabletops chef, lamp, orchid, lavender, teapot (ccw90 ground truth; the
  eight chosen variants copied to `assets/sources/training-data/`), and
  five Infinigen rooms; `assets/build/training-data.sh` writes
  `tabletops-and-rooms.mp4`. The overview twin is gone; the label is now
  "Tabletop digital twins". Five, not four, so the rows fill the width.
- "hold it for another second" (slide 19's pause): 2.5 s, 1.42 to
  3.92 s. "make the arrow head filled in as well": the callout's
  `fill: none` rule also matched the marker's triangle; it now applies
  to the shafts only.
- "on that frame. add some red text and arrow sto the boxes when present
  that say "different indirect light"". Done: the panels layout has
  `callouts` (red text, red arrows, timed like the boxes); slide 19's
  sits between the rows under the indirect column, with arrows up to the
  lamp's box and down to the globe's, during the pause (1.42 to 2.92 s; 3.92 s after "hold it for another
  second").
- "for slide 19 only hold the red box for a second or two. before
  continuing the video to the end". Done: the indirect light pauses on
  9.82 ns from 1.42 s to 2.92 s with the red boxes, then plays to its
  end; the clip loops at 8.8 s.
- Of the method diagram (slide 14): "arrows in slide 14 are kinda
  scuffed. shaft overlaps the tip making it not look clean". Cause: each
  shaft ran to the tip under its arrowhead, and the curved ones bent out
  past its sides. The shafts now end at the head's base (`arrowTo`).
- Superseding the late start below: "ok lets get rid of the shitty delay
  thing in slide 19. revert to old timing. just freeze frame the frame
  that we like and add a red box around the nice two arcs in the first
  row and the singular arc in the second row". Done: both columns start
  together; the indirect light plays from its first lit frame and
  freezes at 9.82 ns 1.44 s in. Red boxes on the lamp's two arcs and
  the globe's thin arc. The freeze became a pause (above).
- Of slide 19 (captured scenes, same line of sight), with a screenshot of
  the indirect column: "i want to freeze frame the indirect light when it
  is on the attached frame. delay the start of the indirect light video
  so that the indirect and directl light stop at roughly the same time?"
  The screenshot is bin 294 from 5.12 ns (9.82 ns) in both rows. Built
  as a late start (indirect from 5.44 s, frozen as the direct light
  ended), then withdrawn by the user (above).
- "can you read in @priorart/SIGASIApresentation_FINAL.pptx . can we use
  the styling in this? use optimal and no orange yellow font. also Font
  sizes (maybe types too not sure) all over the place, id probably pick
  2/3 font sizes and use those and only those consistenlty throguhout the
  pres". Read as Optima (the SIGASIA deck's face). Done: the theme takes
  that deck's look (black, white Optima titles at top left, regular
  weight); every text is white, "ours" and the contribution line are
  its green `#54FF6B` (also the target trajectory and denoised tokens in
  the method scene); indirect-light labels are white, amber stays on the
  plots, bands, and renders; three sizes, 40 / 22 / 16 px, credits
  included (was six: 44, 40, 26, 22, 17, 11.5). Optima is a macOS
  system font, not bundled: a Windows recording would fall back to
  Candara. `priorart/` (190 MB) is excluded locally, not committed.

2026-11-19, while building:

- "If you could actually spend some time on organizing the code a bit,
  merging useful work into the main branches/other branches that would
  be great (incl. feedback that is general to other presentations as
  well). Might be nice to have a glossary of different presentation types
  as well." and the goal "Clean up the code to make it more extensible,
  merge useful work and insights into main/into the core codebase. Some
  of the work for video recordings and voice recordings is also quite
  valuable as well. Some durable instructions for workflows here would be
  great". Framework work, on `framework-sync` and then `main`; this
  deck's part: its media build scripts are in git under `media/`, and
  its pronunciation map is `pronunciation.json`.
- "I think it may be best to pause for a bit, and let my collaborators
  work ... Record progress and pause", after "You did a really wonderful
  job". Paused; see the newest entry for the state and the open list.
- Of the junctions that led a cleanup to empty the lecture's media: "Yeah
  don't use simlinks like that". No junctions or symlinks between
  checkouts; a worktree gets its own copy of the media. Rule in both
  agent files ("Shell safety").
- "By the way my collaborators will be working on the repo
  simultaneously, so do your best to work well with them". Fetch and
  merge before every push; small commits, pushed often; their decisions
  (the theme) are kept and builders are told to touch only their task's
  files.
- Of removing the explainer from `guest-lecture`: "You can leave it that's
  fine. I do think cleaning up and merging relevant material from the
  branches would be good". Cleaned up (2026-11-19): twelve lecture
  worktrees and their branches, all ancestors of `guest-lecture` and
  clean; `../rpt-numbers` and local `lecture-numbers` (merged);
  `gen-nlos-work` (the stopped builders' partial layouts, rebuilt since);
  the empty `../rpt-gen-nlos`. Kept: `lecture-primer-draft-wip` (a
  thirteenth lecture worktree held an uncommitted earlier draft of the
  primer slides, saved as 7f5d636 before its folder was removed);
  `recorder-wip` (the unfinished recorder, for the recording gate);
  `framework-sync` (14 framework commits ahead of `main`, all already in
  this branch; `main` moves after `npm run test:ui` on an idle machine);
  `../rpt-main` (the framework worktree) and `../rpt-tts` (the local
  speech environment). Remote branches are untouched.
- "Also use the "video (6).mp4" file in my downloads directory (flipped
  horizontally) as ours for the real lamp scene": copied to
  `assets/sources/captured-comparison/ours-lamp-20261119.mp4` and used,
  flipped, as ours on the captured comparison's lamp row (791cbf2). "Also
  please push frequently".
- "For related work, more methods should be listed/more visual examples of
  methods should be shown. The visuals should also ideally be tied to a
  concrete technique". A builder is redoing the slide: each visual is the
  output of a named method.
- "For the slides that show the "same LOS but different indirect" maybe
  pause the indirect video to highlight the indirect difference" and "The
  video may also just start a little bit too late".
- Arrow keys (the user's repeated report): the capture slide rebuilt its
  WebGL scene on every visit, 1.1 to 1.5 s from key press to paint; it is
  now prepared once while idle and kept (about 20 ms). Framework: layouts
  can declare `prepare`, a step clock stops once settled (76c6c96,
  5bb000e).
- "Hmm, is there a reason you're pushing to the guest-lecture branch?
  Could push to the gen-nlos-explainer branch?" No good reason: the work
  was moved into this folder while it was on `guest-lecture` and committed
  there. This checkout is now on `gen-nlos-explainer` (which has
  everything; the old skeleton's history is merged in without its
  content) and pushes go there. `guest-lecture` stays at f39f8df, which
  still contains the explainer up to that commit (asked whether to remove
  it there).
- Goal (2026-11-19, afternoon): "Continue with docs\plans\gen-nlos-explainer.md
  plan. Repeat 3-4 times: (a) do a pass on the slides, notes, recorded
  video with subagents, (b) have subagents vet the slides, notes, recorded
  video and report feedback, (c) consolidate feedback, check for bugs, and
  repeat. Merge work often. Commit and push (to both git and R2) often."
  Gate 2 is open.
- A collaborator's feedback, passed on by the user: "Font sizes (maybe
  types too not sure) all over the place, id probably pick 2/3 font sizes
  and use those and only those consistenlty throguhout the pres"; "add
  background behind things that are separate (like the slide im attaching
  theres so much on there it ghets a bit chaotic to look at and theres a
  few others, it hink they could be better compartamentalized"; "the
  related works probably needs to be expanded to elaborate on holi1to3,
  gen3c etc". And the user: "The font sizing feedback/feedback about
  visual consistency should probably apply to other decks too (so it
  should be recorded somewhere permanent)". Done: one type scale in the
  theme (7876039); both rules in the slide style guide and the review
  checklist (a3fbf34). Open: the attached slide did not reach this
  session (which slide?); compartmentalizing the busy slides; related
  work, where this meets the user's earlier "I may not put too much
  emphasis on Holi. Just focus on the 2" (asked).
- Of the narrated run-through: "We can continue to iterate without the
  voiceover for now, but this was useful for testing for the final version
  of a draft". Iteration is on the slides; a narrated run-through is
  recorded again when a draft is ready to be tested whole
  (`assets/build/record-run-through.mjs`, narration in
  `assets/narration/`).
- "Okay, you can also continue with the remaining tasks incl. visualizing
  the ground truth volumes/capture setups for the NLOS reconstruction
  comparison". The pause is lifted for the open items: the ground-truth
  scene and capture-setup column (a builder is on it), the capture
  slide's visuals, and the narration-over-still-visuals audit.
- "There is also a bit of disconnect between the narration and the slides
  on the hardware visualization slide. When say that we capture a video, I
  might show the video. I would also show the indirect light propagating
  for different points potentially. Basically, narration is too long
  without supporting visuals/animations at times". First item of gate 2
  (plan, "For the second pass"); not built during the pause.
- "The "hanging arrow" from the processing the capture slide is still
  there." It was still in the builder's worktree; merged in 3e97a38 (the
  input arrows are removed).
- "Before you record the narration, could you record a video of moving
  through the deck with all of the transitions? Put it in a subdirectory
  of the data folder": `data/gen-nlos/recordings/2026-11-19-first-draft/`.
- "I do actually have to pause for a bit, so could I ask you to: Save
  state, record the ground truth rotation as a later todo; Record a
  runthrough of the presentation (with voiceover if possible)". The
  ground-truth builder is stopped and its todo is in the plan (gate 1,
  "Later todo"); the run-through is recorded from the deck as it stands.
- "Make sure "stanford f-k dataset" and "simulated room" are aligned":
  row labels share a left edge.
- "In "processing the capture" there's a hanging arrow from RGB image in
  the first slide which doesn't lead to anything until the later slides."
  Passed to the builder smoothing the method slides: no element may point
  at nothing.
- On the rotating comparison: "Instead of "captured letters" cite the
  stanford f-k dataset"; "You can show all rotating comparisons at the
  same time, no need for an ease in for 3d-gtr"; "Showing the ground
  truth scene would also be nice if you can pull it", "Same rotation
  animation for the scene. Also showing the position of the camera/its
  fov in the scene" (a builder is rendering it).
- "For future development, add docs and instructions making storyboarding
  a requirement for future presentations": framework commit 870af47
  (both agent files, slide style, plan conventions).
- "Okay the rotating comparison actually looks very very cool. Please
  include it": it follows the reconstruction slide in the method section.
- "For the lidar capture, I might shorten this to a single animation that
  doesn't require a slide switch -- showing pulses that correspond to both
  direct and indirect, sweeping once over the histogram". The capture
  slide is one measurement animation, then the scan.
- "Can you also put the rotating NLOS comparison *after* the last slide?
  I'm not sure I want to have it, since there's already a lot of content.
  But I would like to look at it". It is in an appendix section after the
  closing card.
- "Hmm, you removed the line sweeping across the histogram, animating in
  the pulses on the lhs? You didn't need to do that". It was delayed, not
  removed (a 3.8 s lead in the first step; in the indirect step the cursor
  started only past the direct peak). Both steps now sweep from time 0.
- "To me, the first pulse animation (before showing direct) is
  unnecessary. Also "a different smaller vase" is not really the right
  thing to say. Just say that it hallucinates the wrong object". The
  capture slide has three steps (direct, indirect, scan); the narration
  says "the video model hallucinates the wrong object".
- "I will ask you to pause before doing the second pass (once this first
  draft is complete, soon) just so that I have a chance to take a look at
  everything. Commit and push when this happens too." The first draft
  ends with a commit, a push, and a stop; gate 2 waits for the user.
- "I think you can make the pulse animation on the hardware vis slide (for
  both direct and indirect) slightly faster": 340 ms per ns, from 420.
- "The warped RGB animation also resets between pipeline slides. I might
  just make the others beside the first that animates the warped RGB
  originally just show the last frame?" The streams animate on
  `conditioning` only; later slides show stills of their last frame.
- "Can you also start working on and refining the script (for the
  voiceover)? It should read well." Voiceover v3 (715 words) is in the
  notes and in `data/gen-nlos/script/voiceover-v3.md`; an editor is
  reviewing it by ear.
- "Remember to vet animations. This should be added to the plan." The
  plan's refinement loop has a step for it and the completion criteria
  require it.
- "This all looks quite good. Some smoother animations for the processing
  pipeline (esp. jumps between slides) would be nice". A builder is
  making processing, conditioning, and generation one continuous
  animation.
- On the capture slide: "at the intersection of the first pulse you show
  with the wall, the reflected light highlight looks strange" (a
  camera-facing sprite; now a glow in the wall's plane); "Bring the
  "occluder" label closer to the teapot"; "you should also show the
  light leaving the laser, in addition to coming back (for both direct and
  indirect)"; "offset the scanning pattern slightly? One dot lands under
  the teapot nub." All done.
- "Could you commit and push soon, and spend sometime optimizing the
  performance of the framework/the deck? I just want to make sure visually
  there are no glitches and that it runs well"; "Still having some issues
  with responsive arrow key navigation"; "And content not preloading";
  "Most of these changes should likely help for the whole framework (not
  just this deck)". Preloading: the dev server answers no-cache, so the
  fetched files were requested again by every slide; the framework now
  keeps them in memory (0 media requests while navigating). A performance
  pass is running.
- "Could you make it so that the extents of the navigation bar don't
  change size every time we change slides": the dots no longer animate
  their width (not reproduced headless; to confirm).
- "Is the limitation you listed a limitation in the paper? I might focus
  on something a bit more impactful" and "the main limitation is likely
  that NLOS conveys a limited amount of information": the summary's
  limitation. "The videos also get unsynched for the training data. Make
  sure this doesn't happen here or elsewhere": one video element per
  slide, enforced by the panels layout.
- Of the flatland slide: "Wow the flatland example is really nice"; its
  move to the second part "is just slightly too fast": about 1 s now.
- "Still having lots of issues with content that loads after the slide
  changes" and "It's not just slide transitions -- it's within specific
  slides too (an arrow press should reveal content. but it gets loaded in
  slowly/visibly)". Measured: reveals faded in over 0.39 s (now within
  one frame); a video created on arrival had no frame for up to 3.3 s on
  a first visit (now a poster of its first frame, and every slide's media
  preloaded by the audience view).
- "Still a slight shift in content from the first captured slide to the
  second." The comparison slide reserved a note band under its grid and
  the first did not (16 px); both now place every element identically.
- "Please also be sure to debug transitions. On the related work slide,
  there's flashing in the highlight as we move from NLOS imaging to
  generative view synthesis". Not reproduced headless (one clean frame
  change); suspected cause removed: media keeps full opacity and a veil
  dims it. To confirm with the user.
- "Also as the subtitle on the first slide do "Anonymous CVPR 2027
  Submission"". Done, on the title and closing cards.
- "Make sure there is an instructions markdown file in the presentation
  discussing how to grab the data required for it if we move to a new
  machine". `presentations/gen-nlos-explainer/README.md`.
- On the results slides: "The simulated scenes are also a comparison. If
  you use captured scenes: comparison, use consistent naming for the
  simulated slide title too"; "For the comparisons, I would also try to
  be consistent about which method is shown first/in particular when our
  method appears. In one slide it appears last in another first";
  "Internal consistency in storytelling is very important"; "I would
  make ours first probably"; "For the "same line of sight" slide, I
  might split the propagating light video into direct and indirect to
  make it 4 columns. That way, it looks better when we transition to the
  next slide which also has 4 columns" and "the same layout can be used
  (the images don't jump from one place to another)".
- "Some strange thin outlines where videos *will* appear, before they do
  appear. Also sometimes the content is not fully loaded when I change
  slides". Outlines: a stitched video's edge showed around the covers of
  cells not yet revealed (brightest pixel 219 of 255; 4 after the covers
  reach 2 px past their cells). Loading: media preloading in the
  framework (in progress).
- "The hardware prototype image is nice. Make sure to include a web-gl
  animation of the capture procedure (as in the other reference decks),
  ideally showing direct and indirect light, ideally using the bunny
  scene". Slide 5, being built.
- "The arrow key controls are still a bit unresponsive. Could you also add
  an option to hide the top progress bar?" Measured: a slide change took
  0.8 s (fade out 0.4 s, then fade in 0.4 s); with `defaultTransition:
  none` it takes about 20 ms, and this deck uses it. New framework option
  `progressBar: false` in presentation.json (62761e5), used here.
- "Could you also update the storyboard as the slides evolve so that I can
  provide comments?" The plan's storyboard has a status column and is
  updated in the same commit as the slides it describes.
- "The gates do not have to be sequential on slides. It is more
  sequential on (a) getting slides, (b) capturing/recording a video".
  Sections are built in parallel; recording waits for the slides.
- Of the rebuilt first section: "I like the first few slides much better
  now. Could still use some refinement, but good start", then "I think I
  would save the refinement, for now, for the next iteration stage, and
  prioritize a good first draft of the rest of the presentation". Gate
  1 is now the first draft of the whole deck; refinement follows.
- "honestly, it is most useful to show results in a video that can't be
  demonstrated easily in a paper/pdf supplement. try not to just repeat
  results. we can use videos that are used/highlighted in the
  supplemental web page on the other hand (in addition to other ones
  maybe)". The quantitative slide is out; results are shown in motion.
- "Including classifier free guidance results, and ablations is not
  necessarily important in the presentation. we do not have to exactly
  follow the structure of the paper." The guidance slide and the
  ablations are out of the storyboard.
- "For related work, I may not put too much emphasis on Holi. Just focus
  on the 2---NLOS imaging and generative view synthesis". Slide 7 has
  two columns; HOLI-1-to-3 appears only as a baseline in the results.
- "A hardware photo can be included, but we should also be rendering the
  hardware setup/capture procedure as in the invprop video, the flying
  with photons video (thought the hardware setup isn't exactly the same).
  Relying on the same bunny scene, for visual consistency with the
  website, would be useful". Slide 5 renders the hardware and the
  capture in WebGL on the website's teapot-and-bunny corner scene.
- Goal: "Implement the docs\plans\gen-nlos-explainer.md plan. Repeat 3-4
  times: (a) do a pass on the slides, notes, recorded video with
  subagents, (b) have subagents vet the slides, notes, recorded video
  and report feedback, (c) consolidate feedback, check for bugs, and
  repeat. Merge work often. Commit and push (to both git and R2) often."
- "A few immediate comments: -> The navigation doesn't work (arrow keys
  are broken) -> The slide titles don't really make sense -> The content
  on the slides don't really make sense either. I'm confused about the
  lack of quality here. I gave you a lot of resources and some detailed
  instructions about what this should contain. Kill all subagents, and
  take a step back, and plan out an effective presentation." Then: "Take
  a step back, and plan out the presentation more effectively, given the
  existing plan and the resources I gave you", "Update the plan to make
  sure it's clear, has clear sequential gates, discusses
  refinement/iteration", "Please move all work to this folder. I don't
  like how you created another folder to work off of. We can just create
  another presentation folder here", "Move the plan doc/all work that
  you did in ../rpt... here. Again, I don't like the different folders
  (unless its for a worktree, which should eventually get cleaned up)",
  and "The holi 1-to-3 work is done also, right? That can be removed
  from the plan if so".
- "Again, I want to re-iterate that the goal is not necessarily to do this
  fast. It's to follow the plan and instructions I gave and craft a very
  high quality presentation". Passed to every builder; each gate waits for
  quality, not for the clock.
- "None of the slides appear to be filled out. Also where are you storing
  the presentation? I don't see it in the source tree": the deck lives in
  the worktrees `../rpt-gen-nlos` (served) and `../rpt-gen-nlos-work`, not
  in the main checkout (which stays on `guest-lecture`).
- "No, I'm not asking you to put the paper's own figures on the slides"
  and "I gave you specific instructions for making the deck, which is not
  "put the papers figures there". The instructions are to make a deck that
  looks polished." Slides are composed from result media and our own
  visualizations, in designed layouts; no pasted paper figures.
- "You also do not need to work on video recording before any part of the
  deck is finished. If that's what's overloading things, then don't do it
  yet. You can have sequential gates". The recorder (parked on
  `recorder-wip`) and the TTS evaluation (stopped; its environment is in
  `../rpt-tts`) wait until the deck passes its review gate.

2026-11-18, while planning:

- "Goal set: Repeat 3-4 times: (a) do a pass on the slides, notes,
  recorded video with subagents, (b) have subagents vet the slides, notes,
  recorded video and report feedback, (c) consolidate feedback, check for
  bugs, and repeat" and "Merge work often. Commit and push (to both git
  and R2) often."
- "The "reviewers" need to focus less on correcting content already in
  the paper, and focus more on editing the presentation itself and making
  it good/clear". Review briefs ask for presentation edits (structure,
  flow, visuals, pacing, clarity for a viewer) and for misstatements of the
  paper by the script, not for critiques or rewordings of the paper.
- "I'm also not asking you to change the language from what's in the
  paper, unless it helps with clarity (which sometimes it does, but you
  don't need to "correct" things in the paper)". The narration takes the
  paper's wording by default (its terms, its phrasing of claims) and
  departs from it only for clarity; reviewer rewrites that only "correct"
  the paper's language are not applied.
- Of a reviewer's objection that "feed-forward" conflicts with the
  iterative NLOS solver: "The generative method is also feed forward.
  That's a fine way to classify it." The script keeps "feed-forward" for
  the method, in contrast with HOLI-1-to-3's per-scene optimization.
- Of a reviewer's proposal to say "the brightest value along each ray,
  and its depth" instead of "maximum-intensity projection": "Yeah I don't
  think replacing maximum intensity projection as "the brightest..." is a
  good idea. what you have is too verbose and reads clearly as AI. again,
  sort of anthropomorphising the ray by giving it something (through "its
  depth"). I've asked you not to do this". Keep established technical
  terms (maximum-intensity projection, MIP depth) instead of verbose
  paraphrases; a possessive that gives an inanimate thing something ("its
  depth") counts as anthropomorphism. Reviewer rewrites are screened for
  both before they are applied. To add to docs/style/slides.md on
  `framework-sync` (pending).
- "Yes that is the bucket I was referring to. Use it for large assets in
  this presentation." (the R2 bucket `presentations`), and "Remember to
  upload the holi 1-to-3 comparisons from the tcig r2 bucket to dropbox if
  you haven't already. and tell me what folder you put it in. try not to
  put too much extra stuff in the dropbox folder": the Dropbox folder gets
  only the videos and one short README.
- "Try to use the same orange text black background as the other
  presentations", then "Please take a look at the
  light-transport-and-neural rendering lecture here, which is also well
  formatted", "Not for the colorscheme, but for formatting in general", and
  "But don't use subtitles for the slides like they are used in
  light-transport-and-neural-rendering". Colors from the reference decks
  (black background, white text, orange #FFCC66 titles and accents, Futura
  PT Book, here the open Jost); layout from the lecture (title at top left,
  the visual filling the slide, short labels, credits at bottom right);
  titles without a subtitle line.
- "Make sure to host the presentation site on localhost so that I can look
  at it": `npm run dev -- gen-nlos-explainer --port 5174` from
  `../rpt-gen-nlos` (the branch `gen-nlos-explainer`), at
  http://localhost:5174/. Edits happen in `../rpt-gen-nlos-work` (branch
  `gen-nlos-work`) and reach the served branch by fast-forward once checked;
  the served deck's `public/` and `assets/` are junctions to the working
  copy's.
- "Please launch a subagent whose goal is to handle the uploading of
  Holi-1-to-3 results so that this doesn't get forgotten/saved for last"
- "Please prefer using the pptx files over the video file as primary
  references (though you should be looking through all of them). The
  contrastive path marginalization video is just another reference"
- "I would also please take a look at the standalone website in
  data/gen-nlos" and "Having consistency with the paper/website in terms of
  the scenes we use to visualize things could be nice"
- "You may need to recompile ../gen-nlos"
- "Please use subagents as much as you would like, to carry out multiple
  tasks, to review, etc."
- "Copy over a copy of the main document, and the current (very
  incomplete) version of the supp pdf in ../gen-nlos to data/gen-nlos"
- "Please create a new branch for the presentation, and upload assets that
  you need to a new cloudflare R2 folder in my presentations bucket"
- The request (abridged only by list formatting): "Create a 4 to 5 minute
  explainer presentation & video, as part of the supplemental material of
  gen-nlos paper"; "The paper can be found in ../gen-nlos"; "It is an
  anonymous CVPR submission"; "The presentation should be fit for an award
  candidate/best paper awardee"; "You should vet the document for clarity,
  correctness, understability, many of the things I've asked you to do for
  other presentations here, and iterate on it multiple times"; "You should
  use some good text to voice models to record the entire video & script,
  and make sure that it reads well and sounds good"; "You should look at
  the data in data/gen-nlos -- these contain presentations that are good
  references. Some things to take from them... The broad structure (how
  the idea is introduced with nice results, how related work is
  discussed); Nice visualizations (renderings for the hadware setup);
  Clear delineation of sections and explanations"; "You can find results
  to use in the dropbox in C:\Users\attal\Kyros Group Dropbox\Group
  Folders\tcig-transient-nvs\figures, which should be live synced"; "Look
  in the website sub folder, this contains a supp website which should
  have results that get updated"; "Also look for other results that should
  be included, and be consistent with the main paper (the supp pdf of the
  paper is not complete yet)"; "Please use NLOS algorithm
  results/comparisons that should be stored on the R2 bucket"; "Some
  videos of backprojection renderings could be useful potentially, flag
  something if you need it (ideally in a list of needed things, though try
  not to make it too long)"; "Make use of embedded web-gl to make nice
  visualizations for the presentation"; "Please also upload the results
  from Holi-1-to-3 that are in the R2 bucket to the dropbox folder that I
  linked, specifically the videos showing the rendered trajectories for
  the scenes in the paper from Holi 1-to-3"; "Create the plan in
  docs/plans. You will also have to carry it out without my feedback as I
  will be offline for the night, but do your best to go through review
  cycles."

## Open questions for the user

None open. Resolved: "my presentations bucket" is the R2 bucket
`presentations` (the user, 2026-11-18).

## 2026-12-04 17:00 — `PRESENTATION_CACHE_DIR` landed; the Dropbox checkout served by `npm run dev`

User direction (2026-12-04): "Yes that's fine", to letting the framework
take its cache directory from the environment (the question left open in
the entry below).

- Done, on `main` (93dc407): `cacheDirOf` in `core/tooling/viteConfig.js`
  reads `PRESENTATION_CACHE_DIR`; without the variable nothing changes.
  [Environments](../environments/index.md) has a section on a checkout in
  a synced folder (the cache, packages that are for one operating system,
  Dropbox's 260-character limit on Windows). Tests: `npm test` 111 of
  111 with the new `tests/viteConfig.test.mjs`, `npm run check`,
  `npm run test:ui` 50 of 50, a build of the tutorial, and the tutorial
  served with the variable set (cache in the named directory, none in
  `node_modules`, no error in the browser).
- Merged: `main` into `gen-nlos-explainer` (ff47fd2) and `guest-lecture`
  (bf7db35), both pushed. The merge also brought 43c165b from `main`
  (worktrees and temporary files stay inside the repository), which
  changes the agent files and no deck. `vision-workshop` is not merged,
  as before.
- Done, the Dropbox checkout: fast-forwarded, and served by plain
  `npm run dev -- gen-nlos-explainer --port 5174` with
  `PRESENTATION_CACHE_DIR` set to
  `%LOCALAPPDATA%\presentations-cache\tcig-transient-nvs` (PID 1824, this
  machine only). A headless browser walked the 23 slides: first load 6.7 s,
  no console error, 46 media files requested, one aborted preload
  (`slides/single-image/reference-photo.png`, as in the earlier run; not
  looked into).
- For a person running it there: set the variable in the shell first; it
  is not saved anywhere by this work.
- Open: the missing summary picture; the `deps_temp_21eb2d13` folder left
  in that checkout's `node_modules/.vite`.
- Next: unchanged.

## 2026-12-04 16:25 — served from the Dropbox checkout; two causes found and one left open

User directions (2026-12-04): "You have not uploaded
presentations\gen-nlos-explainer\assets"; "Can you try to host the
presentation from the dropbox folder? it should be able to run now"; "Seeing
a white screen".

Serving. The explainer is served from the Dropbox checkout at
http://localhost:5174/ (PID 29076, this machine only). A headless browser
walked all 23 slides: no console error, no failed request but one aborted
preload, 46 media files requested, frames read at slides 1, 12, 21, 23. It
took three steps to get there:

- `npm run dev` failed: "Cannot find native binding". The checkout's
  `node_modules` was installed on macOS. Added, beside the macOS builds
  and removing nothing: `@rolldown/binding-win32-x64-msvc` 1.2.19 and
  `lightningcss-win32-x64-msvc` 1.33.0, copied from this checkout's
  `node_modules` at the versions the lockfile names.
- `npm run dev` then started and showed a white page. Cause, from the
  server's log: `EBUSY: resource busy or locked, rename ...
  node_modules\.vite\gen-nlos-explainer\deps_temp_...`. Vite keeps its
  dependency cache in `node_modules/.vite` (`createViteConfig`), Dropbox
  opens each new file there to sync it, and the optimizer's last rename
  fails, so the page gets no scripts.
- Served instead through a script in the session's scratchpad that is
  `scripts/dev.mjs` with `cacheDir` set to a folder outside Dropbox. This
  is how it runs now; it is not a fix. Open, for the user to decide: let
  the framework take its cache directory from the environment (a change
  on `main`), or do not run a checkout from a synced folder. Until then
  `npm run dev` in that folder fails on a machine where Dropbox is
  syncing.
- Side effects in the shared folder: the failed start replaced the
  explainer's cache there (`node_modules/.vite/gen-nlos-explainer/`; it
  rebuilds itself) and left a `deps_temp_21eb2d13` folder that could not
  be removed while Dropbox held it.

Upload. Dropbox on Windows does not sync a path of 260 characters or more
(`LongPathsEnabled` is 0 here). Verified by a control: of the 562 files
copied to `assets/`, the 340 with a synced marker have paths of 160 to
259 characters and the 222 without have 260 to 283, with no exception
either way.

- The 222 (292 MB): room-scene meshes (178) and textures (38) and six
  files under `g1/real/*/views/rows/`, all in
  `assets/sources/nlos-comparison/`. Needed to rebuild the NLOS
  comparison media, not to show the deck.
- Done: packed from this checkout into
  `assets/sources/nlos-comparison-long-paths.zip` (161 MB, 222 entries,
  extracted once and compared by checksum) with a note beside it that
  says how to extract it; the 222 copies that could not sync removed from
  the Dropbox checkout. `assets/` there: 342 files, 448 MB, longest path
  259.
- More removed than meant: the cleanup of emptied folders also removed
  about ninety folders under `sources/nlos-comparison/` that were already
  empty in this checkout. No file was involved.
- Not verified: that Dropbox finished uploading the zip.

Next: unchanged.

## 2026-12-04 16:00 — the explainer's `assets/` copied to the Dropbox checkout as well

User direction (2026-12-04): "I don't see the assets uploaded".

- Checked: the 83 files of `public/` and the 8 of `data/gen-nlos/` are
  in the Dropbox checkout on this machine, and each carries the
  `com.dropbox.attrs` stream that the files Dropbox had already synced
  carry. That is evidence they were uploaded, not proof: Dropbox's own
  status was not read.
- Read as: the user looked for a folder named `assets`, which the entry
  below chose not to copy. Hypothesis, not confirmed.
- Done: the explainer's `assets/` copied from this checkout to
  `presentations/gen-nlos-explainer/assets/` there (562 files, 578 MB,
  checksums equal; `build/`, `narration/`, `parked/`, `sources/`). Git
  there ignores it, as it does `public/`. This reverses the "not done, by
  choice" of the entry below for the explainer; the lecture's media are
  still not copied.
- Next: unchanged.

## 2026-12-04 15:55 — the checkout in Dropbox: updated, media added, the references moved into it

User directions (2026-12-04): "Can you also make sure the
research-presentation-template folder in the "video" subfolder of
tcig-transient-nvs contains the assets needed to run it?", "Also make sure
that that research-presentation-template folder there is up to date", and
"You can also put the previous "explainer asssets" folder under here? Under
data/gen-nlos".

The folder is `tcig-transient-nvs/video/research-presentation-template` in
the group's Dropbox: a checkout of this branch made on a Mac (its
`node_modules` holds the macOS builds), which began to arrive on this
machine at 15:41 today. It was left alone until its file count held still
for ninety seconds and its `HEAD` resolved.

- Found: clean, on `gen-nlos-explainer` at 7fc3a0e (2026-11-20), 34
  commits behind the remote, with no `public/` or `assets/` in either
  presentation.
- Done, up to date: fetched from GitHub and fast-forwarded to the remote's
  head. No merge was needed. Run with `core.autocrlf=false` and
  `core.filemode=false` so the files keep their LF endings and no mode
  changes appear on the Mac. The dependencies did not change in those 34
  commits, so its `node_modules` stays valid there.
- Done, media: the explainer's `public/` copied from this checkout (83
  files, 63 MB, checksums equal), after a pull from the bucket here
  (`ASSETS_REMOTE=tcig:`; 50 files, 84 MB, all under `assets/`).
  `node scripts/check.mjs` on the explainer in the Dropbox checkout
  reports the same single error as here: `public/slides/summary/
  robot-outlook-busy-room.png` is missing. It is not in the bucket, not
  in the group's Dropbox folder, and not on this machine.
- Done, references: `explainer-references/` moved, as one rename, to
  `data/gen-nlos/` inside that checkout (eight files, checksums equal
  before and after); its README's paths are rewritten for the new place.
  `/data/gen-nlos/` is added to that checkout's `.git/info/exclude`, as
  it is here, so the paper and decks cannot be committed by a
  `git add -A`.
- Not done, by choice: the explainer's `assets/` (about 580 MB: sources
  for the media scripts, narration audio, parked media) and the lecture's
  `public/` and `assets/`. The deck is shown from `public/` alone.
  `npm install` was not run there: on Windows it would replace the macOS
  builds that the Mac needs. A Windows user of that folder needs their
  own `npm install`, and a checkout shared through Dropbox by two
  operating systems cannot have both.
- Not verified: the deck was not served from the Dropbox checkout (its
  dependencies are for macOS). The check script ran from this checkout
  against that presentation directory.
- Seen, not acted on: `main` has a commit that this branch does not
  (43c165b, 2026-12-02, "Agent files: everything the project owns lives
  inside the repository").
- Open: the missing picture, as before.
- Next: unchanged.

## 2026-12-04 15:37 — the exported prompts cut down to the explainer's session

User direction (2026-12-04): "Can you just make it the prompts for gen
nlos explainer?"

- Done: `explainer-references/prompts.txt` now holds only the session in
  which the explainer was planned, drafted, and reviewed (2026-11-18 21:21
  to 2026-11-19 18:38): 113 prompts, 24 KB, with a header that says so.
  The folder's README row is changed to match. This answers the question
  left open in the entry below.
- Read as: that whole session, including its prompts about the framework
  and the branches, since they were part of that work. Left out: the few
  later prompts that touch the explainer (the room video that did not
  load on the tablet, 2026-11-21; the two copies into Dropbox today).
- With the other sessions gone, the file no longer names the rclone
  configuration folder or a collaborator.
- Next: unchanged.

## 2026-12-04 15:36 — the user's prompts exported to the same folder

User direction (2026-12-04): "Can you export my chat history to explainer
references as well? In a text file", then "All the prompts that I wrote".

- Done: `explainer-references/prompts.txt` in the group's Dropbox folder
  (42 KB, plain text): the 185 prompts the user typed in the three session
  transcripts kept on this machine, word for word, in order, with local
  times; a header says what is and is not in it. The folder's README has a
  row for it.
- Read as: all three sessions, not only the one about the explainer. The
  first (2026-11-17 and 18, 38 prompts) is about the guest lecture deck,
  the second (2026-11-18 and 19, 113) is the explainer, the third
  (2026-11-21 to 2026-12-04, 34) is the framework. To confirm with the
  user: whether the first and third belong in a folder about the
  explainer.
- Counted as a prompt: a typed message, a message queued while a task ran,
  and the condition given to `/goal`. Left out: the agent's replies, tool
  output, notifications, messages between sessions, and the prompts an
  agent wrote for the headless trial sessions. The two images attached to
  prompts are marked, not exported.
- Checked before copying: the whole file read; no credential in it. It does
  name the folder on this machine where the rclone configuration is kept
  (a path, not its contents), and one collaborator by first name.
- Not available: sessions before 2026-11-17, and prompts typed on other
  machines.
- Next: unchanged.

## 2026-12-04 15:30 — the reference material copied to the project's Dropbox folder

User direction (2026-12-04): "Can you put the assets in data/gen-nlos in
the project dropbox folder? So that someone else has access to the assets
that were referenced when creating the presentation?"

- Done: a new folder `explainer-references/` at the top of the group's
  Dropbox folder `tcig-transient-nvs` (beside `figures/`), with six files
  copied from `data/gen-nlos/` and a short README that says what each is
  and how it was used: the two reference decks
  (`video_presentation_invprop.pptx`, `video_presentation_mlif.pptx`),
  the earlier supplementary video
  (`supp-video-2539-final-compressed.mp4`), and the paper of 2026-11-18
  (`gen-nlos-main.pdf`, `gen-nlos-supp.pdf`,
  `gen-nlos-main-and-supp.pdf`). 272 MB. Each copy has the checksum of its
  source; nothing in Dropbox was overwritten or moved.
- Read as: the material that was read to plan the deck, which is what
  "referenced when creating the presentation" names. Left out, to keep the
  shared folder small (the direction of 2026-11-18 quoted above, "try not
  to put too much extra stuff in the dropbox folder", was about another
  upload, and is followed here by choice, not as a rule):
  - `standalone.html`, the supplemental website: a newer copy is already
    in Dropbox, `figures/website/standalone.html`;
  - `recordings/2026-11-19-first-draft/` (137 MB: two review recordings of
    the first draft, their audio and logs) and `script/` (five drafts of
    the script and voiceover): made by this work, not read for it.
- Not changed: `data/gen-nlos/` on this machine, the deck, its README. The
  deck's README could point to the new folder; that is the deck owner's
  edit to make.
- Next: unchanged.

## 2026-11-21 19:30 — on the Windows machine: one picture missing; the touch changes merged

User direction (2026-11-21): "The heavily cluttered room video seems to be
broken." "On the ipad", "It's on the summary slide", and "Please look for
it in R2 to see if it's available It might be in my presentations bucket".

- Found: the summary slide's `outlookImage`,
  `public/slides/summary/robot-outlook-busy-room.png`, is not on this
  machine and is in neither bucket (searched by name in `presentations`
  and in `tcig-projects/research-presentation-template`; the bucket's
  `summary/` holds only `ours-vase.mp4` and its poster). It is on the
  machine it was made on. Until it is pushed
  (`ASSETS_REMOTE=tcig: npm run assets -- push gen-nlos-explainer`, from
  that machine) or sent, step 2 of the summary slide shows a
  missing-image mark here. `npm run check -- gen-nlos-explainer` reports
  that one file and nothing else.
- Done: `hardware/propagating-light.mp4` and its poster, which were in the
  bucket, are copied here (`rclone copyto`, one file each).
- On this machine rclone's configuration is
  `~/Downloads/tokens/rclone.conf` (`RCLONE_CONFIG`), not the location in
  the 2026-11-18 entry below.
- Merged from `main`: the audience view's touch changes, the file serving
  for `--host`, and the two review skills
  ([their plan](../plans/ipad-review.md) and
  [tracker](ipad-review.md)). Capture after the merge
  (`data/captures/gen-nlos-explainer/20261122-001052/`, taken before the
  two hardware files arrived): 46 frames; errors only on `hardware` (the
  video, since copied) and `summary` step 2 (the picture).
- Not pushed: git, and nothing to the bucket.

## 2026-11-19 21:45 — the two work-in-progress branches left the remote

User direction (2026-11-19): "Yes push please and delete those remote
branches".

- `nlos-comparison-polish-wip` (item 7 of the 16:10 open list) is deleted
  from the remote. Its one commit (2316b1f: the comparison's grid
  geometry and a plan row) is kept as
  `assets/parked/nlos-comparison-polish-wip/tracked-changes.patch`, in
  the bucket beside the modified render script and clip, and as a local
  branch on the machine it was made on. Apply it with `git apply` when
  that polish resumes.
- `recorder-wip` (the frame-exact recorder) is deleted from the remote
  too; the [consolidation plan](../plans/framework-consolidation.md)
  says what remains of it.

## 2026-11-19 19:55 — organized: media scripts, recorder, narration

User directions (2026-11-19): "If you could actually spend some time on
organizing the code a bit, merging useful work into the main
branches/other branches that would be great (incl. feedback that is
general to other presentations as well). Might be nice to have a glossary
of different presentation types as well."; "Clean up the code to make it
more extensible, merge useful work and insights into main/into the core
codebase. Some of the work for video recordings and voice recordings is
also quite valuable as well. Some durable instructions for workflows here
would be great"; "Please clean up the extraneous branches on the remote
not representing a presentation when you get the chance to (once their
work is complete). main, gen-nlos-explainer, guest-lecture,
vision-workshop should all stay".

No slide, layout, or note changed in this entry. The framework side is in
the [consolidation tracker](framework-consolidation.md).

- Every script that builds this deck's media is in git, in
  `presentations/gen-nlos-explainer/media/` (nine scripts, one definition
  of where the paper's results are: `figures.sh`, `figures.py`). Re-run to
  identical files: `summary.sh`, `method-scene.py scene`,
  `lidar-capture-mesh.mjs`. The others were not re-run.
- `main` merged (the recorder, the narration tools, workflows, the
  glossary, two skills). `recording.json` holds the old recorder's hold
  table in the framework's format; `assets/build/record-run-through.mjs`
  and `../rpt-tts` are superseded by `npm run record` and `narration/`.
- Recorded with the framework's recorder: steps 6 to 10 silent (26.6 s,
  contact sheet correct), steps 6 to 8 with narration (audio at
  −16.4 LUFS). Two recorder bugs found on this deck and fixed on `main`.
- `npm run narration -- gen-nlos-explainer`: 46 steps, 40 narrated, 738
  words, about 277 s at 160 words a minute.
- The narration in `assets/narration/v4-kokoro-heart/` was made when
  `line-of-sight` had four steps; the recorder refuses it as it is. It is
  made again at gate 3.
- Checked: `npm run check`, `npm test` (79 pass). On `main`:
  `npm run test:ui`, 36 of 36.
- Next, on the user's word: the open list of the 16:10 entry.

## 2026-11-19 16:10 — paused at the user's request, in cycle 1 (c)

User directions (2026-11-19): "I think it may be best to pause for a bit,
and let my collaborators work, just because I don't have any specific
guidance for you at the moment and they may have some ideas they're
implementing." and "Record progress and pause".

- State: the deck has 23 slides and 45 build steps on `gen-nlos-explainer`,
  pushed (git and the bucket). Refinement cycle 1: the pass (a) and the
  vetting (b) are complete (three reviews: content and clarity; layout and
  consistency; animations and transitions); the consolidation (c) is
  partly done. Nothing of this session is running; the user's dev server on
  port 5174 is left up.
- Done in (c), all pushed: text-level content fixes (8e5e156); the first
  room's hidden couch boxed on the simulated comparison (9f4e9e0); one top
  line for every grid, lining figures, sentence-case labels, a larger
  summary result, one-line credits (7c413c2, 462b028); shared panel
  padding and gap tokens in the theme (16e72b0); the recorder's motion
  table for the four-step capture slide and `--disable-lcd-text`.
- Open in (c), not started (two builders were about to start when the
  pause came; their briefs are in this entry's list):
  1. Method slides (`layouts/MethodScene`). Must: a `prepare` and
     `mediaUrl`, since the 3D view appears 200 ms late on a first visit;
     the stream tiles jump when leaving `conditioning` outside the clip's
     hold (re-render the clip to end on a 10 s hold, ease to the last
     view). Should: the light-video tile snaps to its poster on the way to
     `conditioning`; callouts at 22 px; the theme's panel padding and gap;
     `until` on the step clock.
  2. Related work (`layouts/RelatedWork`). The first step in two (f-k
     migration and phasor fields; then HOLI-1-to-3*), four steps in all;
     an "Ours" tile (the new lamp result, "Feed-forward", "Multiple
     objects, nonplanar relays") in place of the green line; the f-k tile
     re-centered; a Lyra 2 clip in which the failure is visible, boxed;
     the theme's panel tokens.
  3. Flatland (`layouts/FlatlandNlos`). Must: arriving backward replays
     the animation (use the capture slide's arrival rule). Should: its
     step 0 runs 10 s under a longer narration (stretch the timeline, or
     shorten the note that 8e5e156 lengthened); panels behind its three
     parts; "scan point" 15 px from the arrow tips.
  4. Light video: two panels (the video; the stills and the timeline).
  5. Capture slide: the time-of-flight mark about 2.3 s later
     (`FLIGHT_START_MS`); the scan beam runs past the right wall's edge at
     1.17 s of the scan; its panels' metrics on the theme's tokens.
  6. Comparison slides: a footnote for the asterisks ("* our
     reimplementation"), as on related work; one reference-photo file for
     both captured slides.
  7. The nonplanar comparison's polish, stopped partway: branch
     `nlos-comparison-polish-wip` (2316b1f: grid geometry, plan row) and
     `assets/parked/nlos-comparison-polish-wip/` (the modified render
     script and its latest render, unreviewed). Goals: cells filled with
     content and larger; capture marks in white (they are still the old
     orange); the method slides' colormap; the Stanford relay's curvature
     visible.
  8. Pace under narration, when a narrated draft is next tested: hardware
     (12 s over one photo), line-of-sight step 0 (7 s over two stills),
     training-data step 1 (2.6 s for the new clips).
- For the user and collaborators to decide (not changed): green marks
  "ours" and also the target trajectory and a token row; red marks the
  hidden region and also the limitation lines and the scan points; amber
  marks indirect light and also the "adjoint" arrow on the flatland slide;
  the typeface is not bundled (a Windows recording is in Candara); where
  the reconstruction slides sit (after `generation` now; the content
  review advised keeping them there); the lecture branch still carries the
  explainer up to f39f8df.
- Not reproduced in a headless browser, still to confirm on the user's
  screen: the flash between related-work steps; the navigation bar changing
  size; four `getContext` page errors seen once during a merge.
- Framework: `framework-sync` is 17 commits ahead of `main` (all in this
  branch). `main` moves after `npm run test:ui` passes on an idle machine;
  not run yet.
- Later gates, unchanged: narration (v4 notes have since changed: re-export
  and re-synthesize; the editor's cuts for length are in the 12:50 and
  content-review notes), the frame-exact recorder (`recorder-wip`), two
  more cycles with the video.
- Resume: fetch and merge `origin/gen-nlos-explainer` first (collaborators
  are committing), read the newest "Standing directions", then take the
  open list above in order, one builder per layout so commits stay small.

## 2026-11-19 15:25 — a cleanup emptied the lecture's media; restored

User directions (2026-11-19): see "Standing directions".

- Found by `npm run check` after merging the collaborator's commits: the
  lecture deck's `public/` and `assets/` in this checkout were empty,
  modified at 13:55, when this session removed thirteen old lecture
  worktrees. Most likely cause (the worktrees are gone, so not verified):
  their `public/` and `assets/` were junctions to this checkout's folders
  and the recursive delete followed them.
- Restored with `npm run assets -- pull light-transport-and-neural-rendering`:
  84 media files and 94 source files; the check passes for both decks
  (38 lecture assets referenced, all present). Not verifiable: whether
  those folders held files never pushed to the bucket.
- Rule added to both agent files (4b2c22a, "Shell safety"): list and
  unlink junctions before removing a directory tree; after a cleanup, run
  the check for every deck.
- Also: a stale dev server of a finished builder (port 5392) was stopped
  by PID; the collaborator's nine commits (the indirect light freezing on
  the boxed arcs, five twins and five rooms on training data, arrowheads
  in the method diagram) are merged and their media pulled.

## 2026-11-19 15:05 — cycle 1 (b): the layout review, handled so far

User directions (2026-11-19): see "Standing directions" (collaborators
work on the branch at the same time).

- Fixed (7c413c2; simulated comparison boxes in 9f4e9e0): one top line
  and the title's left edge for every comparison grid; lining figures on
  ticks and readouts; light-video block at the title's width; hardware
  caption on one line; sentence case on three slides' labels; dimmed
  related-work panels legible; larger summary result; comparison credits
  on one line. The recorder passes `--disable-lcd-text` (ClearType colored
  53 to 69% of lit text pixels in 1080p frames).
- Being built: the nonplanar comparison's polish (cells filled, white
  capture marks, the method slides' colormap, visible relay curvature).
- Open, to consolidate with the animation review: panel padding and gap
  tokens and panels on nlos-reconstruction and light-video; callouts at
  16 px on the method slides against 22 px elsewhere; axis-title and
  row-label grays; related work's first step in two and an "Ours" tile;
  the f-k tile's black band; the asterisk footnote on the comparison
  slides; a box on the indirect difference.
- For the user and collaborators to decide, not changed: green is both
  "ours" and the target trajectory and a token row (the collaborator's
  choice); red is the hidden region, the limitation lines, and the scan
  points; the face is not bundled, so a Windows recording is in Candara.

## 2026-11-19 14:50 — two machines on this branch; cycle 1 vetting

User directions (2026-11-19): see "Standing directions", including the
collaborator's on the Mac (Optima, no orange or yellow text, three sizes).

- Two sessions commit to `gen-nlos-explainer`: this one (Windows) and the
  collaborator's (a Mac). A push from here was rejected; their restyle
  (43362c9) was merged, with one conflict in the capture slide's stylesheet
  resolved by keeping the redesigned slide's classes and applying their
  styling to them. Rule from now on: fetch and merge before every push.
- Their theme stands: white Optima, green for "ours", 40 / 22 / 16 px.
  It replaces this session's orange titles and 44 / 26 / 22 / 17 scale.
  On Windows the face falls back to Candara; lining figures are now set
  for every slide (1cb310a), since Candara's old-style numerals made
  "2027" and "20/20" uneven.
- Pass (a) of cycle 1 is complete: the capture slide's redesign is merged
  (four steps: the scene's own light video, computed from the geometry;
  one measurement with the time of flight marked; three other visible
  points; the scan filling in the video).
- Vetting (b): the content review is in (findings and their handling
  below, when consolidated); the layout review and the animation review
  are running, both told of the new theme.
- Content review, handled so far (8e5e156): shorter summary notes; the
  input view and direct light in one step on the line-of-sight slide; no
  "X gives Y"; the reconstruction slide says it returns to the first part;
  seed notes say what is counted; one name for the steady-state RGB image;
  Image only / Image and propagating light; Stanford f-k dataset. Declined:
  dropping a section card (the user asked for clear delineation of
  sections). Open: red boxes and row labels on the simulated comparison;
  related work's first step split in two and an "Ours" tile in place of the
  green line; the footnote for the asterisks on the comparison slides; a
  box on the indirect difference; the comparison's colormap against the
  method slides'; scan points and the adjoint arrow sharing colors with
  other meanings (the user has approved those slides' look: ask).

## 2026-11-19 14:25 — cycle 1, pass (a): merged so far

User directions (2026-11-19): see "Standing directions" (the refinement
goal; a collaborator's feedback; related work; the light videos; branch).

- Merged and pushed (branch `gen-nlos-explainer`): the performance fixes
  (the capture slide is built once and kept: 1.1 to 1.5 s became about
  20 ms); one type scale; related work as five method tiles in two panels,
  each the output of the method it names (the interim bicycle clip was a
  CGLS reconstruction and was dropped); panels behind the parts of the
  three method slides; the ground-truth scene column on the nonplanar
  comparison (room geometry with the lidar and its field of view; for the
  Stanford-FK row the capture setup only, the scanner position fitted to
  the dataset's direct times of flight, 3.7 mm RMS, since the dataset has
  no ground truth and does not give the position); the new lamp result;
  the line-of-sight light videos (start with the light, pause on the
  largest difference); section 1's logged findings.
- Still building: the capture slide's redesign (narration always with a
  moving visual).
- Not reproduced: four page errors (`getContext` of null) seen once during
  rapid navigation right after a merge; a second run was clean.
- Next: merge the capture slide; `npm run test:ui` on the idle machine and
  move `main`; then (b), vetting by fresh reviewers (content and clarity;
  layout, type, and compartments; every animation and slide change), and
  (c), consolidation.

## 2026-11-19 13:40 — paused by the user; run-through recorded

User directions (2026-11-19): see "Standing directions" (pause, save state,
record a run-through; the ground-truth rotation is a later todo).

- Deck: 23 slides, 45 build steps, all drafted (storyboard in the plan).
  Since 12:50: the WebGL lidar capture on the bunny scene (one measurement
  animation, then the scan); the method on the vase scene in 3D, three
  slides run as one animation; the flatland reconstruction; the rotating
  NLOS comparison (in the method section); voiceover v4 in the notes.
- Recordings, local only, in
  `data/gen-nlos/recordings/2026-11-19-first-draft/` (README there):
  `deck-transitions-silent.mp4` (4:57) and `run-through-narrated.mp4`
  (5:37, Kokoro `af_heart`, local; -16.6 LUFS). Made with
  `assets/build/record-run-through.mjs`: real-time capture from headless
  Edge on the GPU (about 40 frames per second received, laid on a 30 fps
  grid), not the frame-exact recorder on `recorder-wip`.
- Checked: the last frame of every step (contact sheet); frames across the
  method slides' transitions; a local transcription of the narrated mix
  matches the script except "pretrained" heard as "protrained" and
  "one to three" heard as "1-3"; NLOS is spoken "en-loss".
- Narration: `assets/narration/v4-kokoro-heart/` (script, pronunciation
  map, 39 segments, manifest). The larger voice model (Qwen) took hours
  per clip on this machine and was not used.
- Open for the second pass (waits for the user): narration over still
  visuals, the capture slide first (plan, "For the second pass"); length
  (5:37 against 5:00); the ground-truth scene column (plan, "Later
  todo"); the logged review findings of section 1 (entry 12:50); whether
  the reconstruction slides should follow the processing slide; the flash
  on related work and the navigation bar's size, neither reproduced
  headless; arrow-key responsiveness (performance pass still running at
  this entry).

## 2026-11-19 12:50 — first draft: 16 slides served; four visualizations building

User directions (2026-11-19): see "Standing directions".

- Built here: title and closing cards; section cards (text only, as the
  reference decks'); single-image, light-video (time axis from the
  website's mapping, frame k = bin 320 + k at 16 ps, checked against the
  paper's three labeled stills), novel-views; hardware (the masked photo
  a stopped builder had prepared); related-work; training-data;
  line-of-sight (direct and indirect light rendered separately from
  `aligned_transients.h5` with the website's processing);
  captured-comparison; room-scale; summary.
- Framework (on `framework-sync`, merged here): `progressBar: false`;
  media preloading in the audience view; a `poster` on video media.
- Fixed: 0.8 s slide changes (now instant for this deck); 0.39 s reveal
  fades (instant); empty video frames on arrival (posters, preloading);
  video edges around unrevealed cells (covers 2 px larger); a 16 px
  shift between the two captured slides.
- A mistake to avoid: two chained shell commands deleted media after an
  earlier step in the chain had failed, breaking the served deck for a
  few minutes each time. Deletions now run only after the replacement
  is built and the check passes, as separate commands.
- Logged for gate 2 (refinement), from the two reviews of section 1:
  tie the light video's playback to the narration per step (the loop
  runs free: about 4 s of it shows almost nothing); longer holds on the
  final view; a label that says what the red box marks; the playhead in
  white, larger axis type; the first step of single-image shows one
  still while the narration says view synthesis; card and title sizes;
  red boxes 3 px; capture frames that show a mid-loop time.
- Pushed: git `guest-lecture` and `framework-sync`; media to the bucket
  `presentations`, folder `gen-nlos-explainer/` (rclone check: 0
  differences).
- Next: merge the four visualization slides as they land; then gate 2.

## 2026-11-19 11:10 — stopped, moved here, plan rewritten

User directions (2026-11-19): see "Standing directions" (stop the
subagents, step back and plan, sequential gates, one folder).

- Stopped: all five slide builders and their dev servers and browsers
  (by PID). Their partial layouts are parked, unreviewed, on branch
  `gen-nlos-work` (c9dc22f).
- Checked, arrow keys: a browser probe shows the position advancing on
  every press; the placeholder slides declared build steps that changed
  nothing on screen, so presses looked dead. Cause: steps without a
  visual change, not the navigation code. The storyboard now requires a
  visible change per key press.
- Moved: the deck, plan, and tracker into this checkout on
  `guest-lecture` (framework commits merged from `framework-sync`:
  the step clock, three, Jost, the extract-pptx notes fix, two style
  rules); `public/` and `assets/` moved; the worktrees `../rpt-gen-nlos`
  and `../rpt-gen-nlos-work` removed (branches `gen-nlos-explainer` and
  `gen-nlos-work` remain). Left outside: `../rpt-tts` (the local TTS
  environment, partly installed) and an empty `../rpt-gen-nlos` folder
  that a running program holds open.
- Plan: rewritten. Gate 1 is the storyboard (20 slides after the
  reference decks' structure); gates 2–6 build one section each through
  the refinement loop; gate 7 is two whole-deck cycles; narration,
  recording, and two more cycles with the video follow. The HOLI-1-to-3
  upload is done and out of the plan.
- Next: gate 1, then gate 2 (the problem-statement section).

## 2026-11-18 23:10 — research in; script v2; skeleton served

- HOLI-1-to-3 upload done: Dropbox `figures/holi_1_to_3_trajectories/`
  holds four videos (captured lamp and globe, cw45, encoded from the
  bucket's `frames_flipped/` PNGs because the bucket's `video.mp4` is
  mirrored; rooms `normal_3000037` and `zone_full_3000023`, copied
  unchanged) and a README. Source: `tcig-projects/fk-torch/outputs/
  holi_video_v2_frames_20261117/`. The figure panels are frame 19 of the
  captured trajectories (PSNR match; the bucket README's "frame 21" is
  wrong, corrected in the Dropbox README).
- Reference decks (primary: the two pptx; secondary: the contrastive path
  marginalization video): payoff within a minute; a CG hardware render
  with a pulse shell, then a histogram inset, then the measured video;
  related work by category with a red limitation line and spotlight
  dimming, then a green contribution line; silent section cards; about 8
  words a slide; narration in "we", present tense, about 600–700 words.
  Black, white, #FFCC66, Futura PT. Finding to fix on `framework-sync`:
  `scripts/extract-pptx.mjs` matches notes to slides by file number
  instead of each slide's relationships, so notes come out shifted.
- Bucket (`tcig-projects`): our, GEN3C*, and Lyra 2 videos for the paper
  scenes are only in Dropbox (`6_QualExperimental/scenes/*/prediction`,
  `5_QualSimulation/assets`); captured transients for the lamp and globe
  exist only as raw `.mat` (no video in the bucket; Dropbox has
  `6_QualExperimental/scenes/paperscene{5,6}/transient/preview.mp4` and
  `1_teaser/lidar_wave_frames/combined/combined_overlay.mp4`); NLOS
  comparison stills and volumes in `nlos_results_pages_20261114/
  nonplanar_nlos_results/`; conditioning MIP videos in
  `scene_exports/paperscene5_6_v2_original_20261114_v2/…/conditioning/`;
  room meshes and cameras in `scene_exports/test100_*`. Paper scene ids:
  lamp `paperscene5_v2`, globe `paperscene6_v2` (trajectory cw45); rooms
  `normal_3000037`, `zone_full_3000023`.
- Script cycle 1: a correctness review and a clarity review of v1, both
  applied in v2 except where they conflict with the user's directions
  (no paraphrase of "maximum-intensity projection"; "feed-forward" kept;
  no rewording of the paper's language). v2 follows the paper's
  sentences, 735 words.
- For the paper, not the video (to tell the user): the compiled
  supplement prints "[TODO: Victor …]" notes and a TODO naming "the
  Stanford setup" (`\TODO` is active in preamble.tex), which would break
  anonymity; the tabletop training set is 52 scenes / 416 trajectories in
  Sec. 4 but 44 / 352 in the supplement.
- Done: the deck skeleton (19 slides, six sections, notes from script
  v2), commit 6dcdfff, pushed as `gen-nlos-explainer`.
- Next: the recorder merge, the media, the custom layouts, the narration.

## 2026-11-18 21:45 — plan written; research running

User directions: see "Standing directions" (all of 2026-11-18).

- Done: the paper compiled with MiKTeX into a scratch directory (bibtex
  needs `BIBINPUTS`/`BSTINPUTS` set to the paper directory when the output
  directory differs; MiKTeX prints "unsupported version of Windows" and
  carries on). Pages 1–12 are the main paper, 13–23 the supplement; split
  losslessly with Ghostscript into `data/gen-nlos/gen-nlos-main.pdf`,
  `gen-nlos-supp.pdf`, and the combined `gen-nlos-main-and-supp.pdf`.
  `data/gen-nlos/` is excluded through `.git/info/exclude` (it was
  untracked and not ignored).
- Done: branch `gen-nlos-explainer` in worktree `../rpt-gen-nlos`, from
  `framework-sync` (main plus the canvas hooks and widgets, pending an idle
  `npm run test:ui` before `main` moves); `npm run new -- gen-nlos-explainer`.
- Found: rclone's configuration is `~/Downloads/rclone.conf`
  (`RCLONE_CONFIG`); the remote `tcig:` has two buckets, `presentations`
  (empty) and `tcig-projects`. `ASSETS_REMOTE=tcig:` makes `npm run
  assets` address `tcig:/presentations/<id>/…`, the `presentations` bucket.
- Running: reference-deck analysis, website and Dropbox inventory, bucket
  inventory, local TTS evaluation, and the HOLI-1-to-3 upload.
- Next: script and storyboard v1 from the reports.
