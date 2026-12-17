# 에셋 출처와 라이선스

외부 에셋을 추가할 때마다 이 표에 **출처, 제작자, 라이선스**를 적는다.
상업적 이용 불가(NC)나 재배포 금지 라이선스의 에셋은 쓰지 않는다.

## 직접 만든 것
| 에셋 | 방법 | 라이선스 |
|---|---|---|
| `tiles/`, `sprites/`, `ui/`의 모든 PNG | 이 저장소의 `tools/art/` 코드로 생성 (`npm run assets`) | 이 프로젝트 소유 |
| 모든 소리 (효과음 120, 곡 22) | 소리 파일 없음. 게임이 켜질 때 `src/audio/` 코드가 `src/data/sounds.json`(조리법), `src/data/music.json`(이 게임을 위해 새로 지은 악보)으로 합성 (`docs/systems/30-sound.md`) | 이 프로젝트 소유 |

크리처(솜싹, 솜잎이, 솜꽃이, 이끼돌이, 물망울, 숯깨비, 뾰로통버섯, 꼬마버섯, 찌릿벌레)와 가구, 장비 그림은 이 프로젝트의 오리지널 디자인이다.

## 외부 에셋
| 에셋 | 출처 | 제작자 | 라이선스 | 메모 |
|---|---|---|---|---|
| `fonts/Galmuri9.woff2`, `fonts/Galmuri11.woff2` | https://github.com/quiple/galmuri (npm `galmuri` 2.40.3) | Lee Minseo (quiple) | SIL Open Font License 1.1 | 상업적 이용/재배포 가능. 라이선스 전문은 `fonts/Galmuri-LICENSE.txt` |
| `fonts/Jua-Korean.woff2`, `fonts/Jua-Latin.woff2` | https://github.com/google/fonts (npm `@fontsource/jua` 5.3.0의 `files/jua-korean-400-normal.woff2`, `files/jua-latin-400-normal.woff2`) | The BM JUA Project Authors | SIL Open Font License 1.1 | UI의 제목, 버튼, 숫자. 라이선스 전문은 `fonts/Jua-LICENSE.txt` |
| `fonts/Pretendard-Regular.woff2`, `-Medium`, `-SemiBold`, `-Bold` | https://github.com/orioncactus/pretendard (npm `pretendard` 1.3.9의 `dist/web/static/woff2-subset/`) | Kil Hyung-jin (orioncactus) | SIL Open Font License 1.1 | UI의 본문, 설명, 대화. 자주 쓰는 한글만 든 줄인 판(subset)이다. npm 패키지에 라이선스 파일이 없어 전문은 넣지 못했다 (원본 저장소의 `LICENSE` 참고) |

## 효과 그림의 원본 코드 (2026-12-01, docs/systems/22-vfx.md)
| 에셋 | 출처 | 제작자 | 라이선스 | 메모 |
|---|---|---|---|---|
| `sprites/vfx/*.png` (스킬과 맞는 효과 30장) | https://github.com/patch-gg/pixelfx (0.3.1, 쓰는 효과의 코드만 `tools/art/pixelfx/`에 들여옴) | Patch, Hugo Duprez | MIT | 효과 코드를 `tools/art/vfx.mjs`가 우리 팔레트(몽글 80)로 다시 칠해 시트로 뽑는다. 라이선스 전문 `tools/art/pixelfx/LICENSE`, 알림 `NOTICE.md` (`src/core/sim.js`와 일부 효과는 Sprite Fusion의 MIT 효과를, `src/core/act.js`는 Hollow Crown(rehan-remade, MIT)을 고쳐 씀). pixelfx의 글꼴(Patch Pixel)은 들여오지 않았다 |

## 작업에 쓴 Claude Code 스킬 (`.claude/skills/`, 게임에 들어가지 않음)
| 스킬 | 출처 | 라이선스 |
|---|---|---|
| pixel-art-studio | https://github.com/Gamezxz (2026-11-17) | MIT |
| pixelfx | https://github.com/patch-gg/pixelfx | MIT |
| game-feel | https://github.com/gamedev-skills/awesome-gamedev-agent-skills | Apache-2.0 |
| vfx-realtime | https://github.com/omer-metin/skills-for-antigravity | Apache-2.0 |

## 코드 라이브러리 (참고)
| 라이브러리 | 라이선스 |
|---|---|
| Phaser 3 | MIT |
| Vite, Vitest, TypeScript | MIT / Apache-2.0 |
