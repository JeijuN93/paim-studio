# 팜스튜디오 (Palm Studio) 2.0

내 손안의 1인 AI 스튜디오 PWA + Notion 5 DB + Google Drive 자산 관리 저장소입니다.

- **iPhone 앱(PWA)**: https://jeijun93.github.io/paim-studio/
- **Notion 허브**: https://app.notion.com/p/Palm-Studio-43fe47e14a1281148ea0d163caf0839b
- **Google Drive 루트**: https://drive.google.com/drive/folders/1cYyRpWM-wVMXrBS4hTyCPji0yfEFO0Hy

## 5개 탭 구성 (v2.0)
1. **홈**: 전체 완료율, 순이익, 승인 대기 알림, 오늘의 업무, AI 직원 상태
2. **제작**: `쇼츠 / 블로그 / AI 음악` 필터, 10단계 파이프라인, **최종 승인 체크(승인 전 게시 차단)**
3. **직원**: AI 직원 6명(`GPT`, `Gemini`, `Neon`, `Muse`, `Claude Code`, `Pickle`) 역할·비용·업무 지시
4. **자동화**: 파이프라인 현황, Notion DB 링크, 실행 이력·오류 메모
5. **수익**: 4개 트랙 매출·비용·투입 시간 입력 및 순이익 자동 계산

## Claude Code 연동 기준
- DB/폴더 ID와 10단계 승인 규칙은 `scripts/workflow-config.json`에 정리되어 있습니다.
- API 키·토큰·개인정보는 **절대 이 공개 저장소에 커밋하지 않습니다.**
- `main` 브랜치에 푸시하면 GitHub Pages로 자동 배포됩니다.
