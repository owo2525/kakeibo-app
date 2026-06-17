# 家計簿アプリ（Angular 9 + Docker）

Node 12.x Angular 9.1で作成した家計簿アプリです。

Docker環境でフロントエンドを起動できます。疑似DBを使用しているので、localhostに保存されます。

tsconfig.jsonは永遠とバージョンを上げろと怒ってます。

---

## 使用技術

- Angular 9
- TypeScript
- RxJS
- SCSS
- Docker / Docker Compose

---

## 機能

- 収支の登録（収入 / 支出）
- 収支一覧表示
- 収支削除
- 月別集計

---

## 起動方法

### node_modulesをインストールする

```bash
npm install
```

### Dockerで開発環境を立ち上げる

```bash
docker compose up app-dev
```

### Dockerで本番環境を立ち上げる

```bash
docker compose --profile production up app
```
