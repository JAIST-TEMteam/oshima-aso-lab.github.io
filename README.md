# oshima-aso-lab.github.io
Official website of Oshima–Aso Laboratory, JAIST

## メンバー紹介 / Member directory

| | 日本語 | English |
| --- | --- | --- |
| 現在 / Current | [members/](members/) | [members/en/](members/en/) |
| 過去 / Former | [members/alumni/](members/alumni/) | [members/en/alumni/](members/en/alumni/) |

メンバー情報は [members/members.json](members/members.json) を編集します。
所属が変わった場合は該当する項目を `current` と `former` の間で移動し、必要に応じて `period` に在籍期間を記入してください。
`category` は `faculty`、`researchers`、`doctoral`、`masters`、`other` のいずれかです。
`name`、`role`、`research` には `ja` と `en` を記入します。未確認の項目は `null` にすると仮表示になり、英語名が未確認の場合は確認済みの日本語名が表示されます。
`country` は公開資料で確認した国・地域の2文字コード（大文字）、`photo` は `members/` からの相対パスです。

To preview locally, run `python -m http.server 8000` from the repository root and open `http://localhost:8000/`.
The pages load the shared roster over HTTP and can be served directly by GitHub Pages.

### 出典 / Sources

- Jimdo の日本語版を在籍区分と学年の基準とし、日英の公開ページを氏名・研究テーマ・国旗・写真の確認に使用しました（2026年12月2日確認）。[メンバー](https://www.jaist-oshima-labo.com/日本語-ホーム/メンバー/) · [過去に在籍されていた方](https://www.jaist-oshima-labo.com/日本語-ホーム/メンバー/過去に在籍されていた方/) · [Member](https://www.jaist-oshima-labo.com/english/member/) · [Past member](https://www.jaist-oshima-labo.com/english/member/past-member/)
- 教員の研究テーマは JAIST の研究室一覧を参照しました。[JAIST 研究室一覧](https://www.jaist.ac.jp/newstage/laboratory/field/マテリアルサイエンス/)
- 西田勇希さんの英語名は日本顕微鏡学会のプログラムを参照しました。[日本顕微鏡学会 第82回学術講演会](https://conference.wdc-jp.com/microscopy/conf2026/common/doc/2026_program.pdf#page=63)
- 国旗画像の配布元 / Flag assets: [Flagcdn](https://flagcdn.com/)
