FROM node:22-alpine AS frontend
WORKDIR /src/frontend
COPY frontend/package.json ./
RUN npm install
COPY frontend/ ./
RUN npm run build

FROM golang:1.24-alpine AS backend
WORKDIR /src/backend
COPY backend/go.mod ./
COPY backend/ ./
RUN go test ./... && CGO_ENABLED=0 go build -trimpath -ldflags="-s -w" -o /out/dvrapp .

FROM alpine:3.21
RUN apk add --no-cache ffmpeg ca-certificates
COPY --from=backend /out/dvrapp /usr/local/bin/dvrapp
COPY --from=frontend /src/frontend/dist /app/static
EXPOSE 8080
ENTRYPOINT ["/usr/local/bin/dvrapp"]
