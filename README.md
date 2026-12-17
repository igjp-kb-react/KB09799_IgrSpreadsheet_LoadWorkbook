# IgrSpreadsheet にワークブックを読み込む

IgrSpreadsheet に、ローカル環境にあるワークブック (Excel ファイル) を読み込んで表示するサンプルです。
`<input type="file">` で選んだファイルを、Excel ライブラリの `Workbook.load` で `Workbook` として読み込み、`IgrSpreadsheet` の `workbook` プロパティに設定すると、スプレッドシートにファイルの内容が表示されます。

詳しい解説は、KB 記事「[IgrSpreadsheet にワークブックを読み込む](https://kb.jp.infragistics.com/?p=9799)」を参照してください。

## ポイント

- [src/App.tsx](src/App.tsx): 選択したファイルを `Workbook.load` で読み込み、`IgrSpreadsheet` の `workbook` に設定しています。
- [src/main.tsx](src/main.tsx): スプレッドシートと Excel ライブラリのモジュールを登録しています。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
